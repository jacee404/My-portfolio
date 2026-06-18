import React from 'react'

const items = [
	{
		name: 'HTML',
		level: 'Advanced',
		desc: 'Semantic HTML5, accessible markup, forms, meta/SEO and structured content.'
	},
	{
		name: 'CSS',
		level: 'Advanced',
		desc: 'Responsive layouts, Flexbox, Grid, animations, and preprocessor experience (Sass).'
	},
	{
		name: 'JavaScript',
		level: 'Advanced',
		desc: 'Modern ES6+, DOM manipulation, async/await, fetch API and modular code.'
	},
	{
		name: 'React',
		level: 'Intermediate - Advanced',
		desc: 'Functional components, hooks (useState/useEffect/useContext), routing and component composition.'
	},
	{
		name: 'GitHub',
		level: 'Intermediate',
		desc: 'Branching, pull requests, code reviews, resolving conflicts, and basic CI integrations.'
	}
]

export default function Technologies() {
	return (
		<section className="technologies" aria-labelledby="tech-heading">
			<h2 id="tech-heading">Technologies</h2>
			<p className="technologies__intro">Summary of my knowledge and experience:</p>
			<ul className="technologies__list">
				{items.map((t) => (
					<li key={t.name} className="technologies__item">
						<div className="technologies__header">
							<strong className="technologies__name">{t.name}</strong>
							<span className="technologies__level"> — {t.level}</span>
						</div>
						<p className="technologies__desc">{t.desc}</p>
					</li>
				))}
			</ul>
		</section>
	)
}

