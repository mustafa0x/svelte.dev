import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import {
	extract_frontmatter,
	is_in_code_block,
	slugify,
	smart_quotes,
} from '../../../packages/site-kit/src/lib/markdown/utils.ts'
import { render_content_markdown } from '../../../packages/site-kit/src/lib/markdown/renderer.ts'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const ROOT = path.resolve(__dirname, '..')
const CONTENT = path.join(ROOT, 'content')
const DOCS_DIR = path.join(CONTENT, 'docs')
const OUT = path.join(ROOT, 'static', '_docs')

function walk_md_files(dir) {
	/** @type {string[]} */
	const out = []
	for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
		const p = path.join(dir, ent.name)
		if (ent.isDirectory()) {
			// Ignore generated and hidden content folders.
			if (ent.name.startsWith('.')) continue
			out.push(...walk_md_files(p))
		}
		else if (ent.isFile() && ent.name.endsWith('.md')) out.push(p)
	}
	return out
}

function ensure_dir(p) {
	fs.mkdirSync(p, { recursive: true })
}

function write_json(file, data) {
	ensure_dir(path.dirname(file))
	fs.writeFileSync(file, JSON.stringify(data), 'utf8')
}

function remove_section(slug) {
	return slug.replace(/\/[^/]+(\/[^/]+)$/g, '$1')
}

function create_summary(document) {
	return {
		slug: document.slug,
		metadata: document.metadata,
		children: (document.children ?? []).map(create_summary),
	}
}

function create_docs(index) {
	/** @type {{topics: Record<string, any>, pages: Record<string, any>}} */
	const docs = { topics: {}, pages: {} }

	const docs_root = index['docs']
	if (!docs_root) throw new Error('Missing docs root (content/docs/index.md)')

	for (const topic of docs_root.children ?? []) {
		const pkg = topic.slug.split('/')[1]
		const sections = topic.children ?? []
		const transformed_topic = (docs.topics[topic.slug] = { ...topic, children: [] })

		for (const section of sections) {
			const pages = section.children ?? []
			const transformed_section = { ...section, children: [] }
			transformed_topic.children.push(transformed_section)

			for (const page of pages) {
				const slug = remove_section(page.slug)

				if (Object.hasOwn(docs.pages, slug)) {
					throw new Error(`${docs.pages[slug].file} conflicts with ${page.file}`)
				}

				const transformed_page = (docs.pages[slug] = {
					...page,
					slug,
					next: page.next?.slug?.startsWith(`docs/${pkg}/`)
						? { slug: remove_section(page.next.slug), title: page.next.title }
						: null,
					prev: page.prev?.slug?.startsWith(`docs/${pkg}/`)
						? { slug: remove_section(page.prev.slug), title: page.prev.title }
						: null,
				})

				transformed_section.children.push(transformed_page)
			}
		}
	}

	return docs
}

function rel_posix(from, to) {
	return path.relative(from, to).split(path.sep).join('/')
}

function create_index_from_files(files, content_root) {
	/** @type {Record<string, any>} */
	const content = {}
	/** @type {any[]} */
	const roots = []

	for (const abs of files) {
		const rel = rel_posix(content_root, abs)
		const file = rel
		const slug = file
			.replace(/(^|\/)[\d-]+-/g, '$1')
			.replace(/(\/index)?\.md$/, '')

		const text = fs.readFileSync(abs, 'utf8')
		let { metadata, body } = extract_frontmatter(text)

		if (!metadata.title) {
			// Be forgiving for generated fragments: fall back to the first H1, otherwise skip.
			const m = body.match(/^#\s+(.+)\s*$/m)
			if (m) {
				metadata.title = m[1]
			} else {
				console.warn(`skip: missing title in ${slug}`)
				continue
			}
		}

		metadata.title = smart_quotes(metadata.title)
		if (metadata.description) {
			metadata.description = smart_quotes(metadata.description).replace(/`(.+?)`/g, '<code>$1</code>')
		}

		const sections = Array.from(body.matchAll(/^##\s+(.*)$/gm)).reduce((arr, match) => {
			if (is_in_code_block(body, match.index || 0)) return arr
			const title = smart_quotes(match[1])
				.replace(/`(.+?)`/g, (_, contents) =>
					contents.replace(/</g, '&lt;').replace(/>/g, '&gt;')
				)
				.replace(/_(.+)_/g, (_, contents) => `<em>${contents}</em>`)

			arr.push({ slug: slugify(title), title })
			return arr
		}, /** @type {Array<{slug: string, title: string}>} */ ([]))

		content[slug] = {
			slug,
			file,
			metadata,
			breadcrumbs: [],
			body,
			sections,
			children: [],
			prev: null,
			next: null,
		}
	}

	for (const slug in content) {
		const parts = slug.split('/')
		parts.pop()

		const document = content[slug]
		if (parts.length === 0) {
			roots.push(document)
		} else {
			let parent = content[parts.join('/')]
			if (parent) {
				parent.children.push(document)
				while (parts.length) {
					document.breadcrumbs.unshift({ title: parent.metadata.title })
					parts.pop()
					parent = content[parts.join('/')]
				}
			} else {
				roots.push(document)
			}
		}
	}

	let prev = null
	for (const document of roots) {
		prev = create_links(document, prev)
	}

	return content
}

function create_links(document, prev) {
	if (document.body) {
		link(prev, document)
		prev = document
	}

	for (let i = 0; i < (document.children?.length ?? 0); i += 1) {
		prev = create_links(document.children[i], prev)
	}

	return prev
}

function link(prev, next) {
	if (prev) prev.next = next && { slug: next.slug, title: next.metadata.title }
	if (next) next.prev = prev && { slug: prev.slug, title: prev.metadata.title }
}

async function main() {
	ensure_dir(OUT)
	ensure_dir(path.join(OUT, 'topic'))
	ensure_dir(path.join(OUT, 'page'))

	const md_files = walk_md_files(DOCS_DIR)
	const index = create_index_from_files(md_files, CONTENT)

	const docs = create_docs(index)

	// Write per-topic sidebar index
	for (const topic_slug of Object.keys(docs.topics)) {
		const topic = docs.topics[topic_slug]
		const topic_name = topic_slug.split('/')[1]
		const first_page_slug = topic.children?.[0]?.children?.[0]?.slug ?? null

		write_json(path.join(OUT, 'topic', `${topic_name}.json`), {
			topic: topic_name,
			first_page_slug,
			sections: topic.children.map(create_summary),
		})
	}

	// Write per-page payloads (render markdown to HTML at build time)
	for (const slug of Object.keys(docs.pages)) {
		const page = docs.pages[slug]
		const [, topic, ...rest] = slug.split('/')
		const page_path = rest.join('/')

		const body_html = await render_content_markdown(page.file, page.body, { check: false })

		write_json(path.join(OUT, 'page', topic, `${page_path}.json`), {
			document: {
				slug: page.slug,
				file: page.file,
				metadata: page.metadata,
				breadcrumbs: page.breadcrumbs ?? [],
				prev: page.prev,
				next: page.next,
				body_html,
			},
		})
	}

	console.log(
		`generated docs json: topics=${Object.keys(docs.topics).length} pages=${Object.keys(docs.pages).length}`
	)
}

main().catch((e) => {
	console.error(e)
	process.exit(1)
})
