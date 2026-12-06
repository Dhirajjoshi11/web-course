# E5 – React Comparison

## Lighthouse Results

I tested both menu versions using Google Lighthouse in Chrome with Desktop settings.

| Category | Original JavaScript | React |
|---|---:|---:|
| Performance | 93 | 94 |
| Accessibility | 100 | 98 |
| Best Practices | 96 | 96 |
| SEO | 100 | 90 |

React achieved a slightly higher Performance score. The original JavaScript version scored higher in Accessibility and SEO, while both versions received the same Best Practices score.

These results are from local tests and may vary between runs. Lighthouse also reported that the original page loaded slowly, so its results may be incomplete.

## Comparison

The original website uses HTML, CSS and JavaScript. The React version uses React and TypeScript, with components to organize the application.

React makes it easier to manage reusable components, application state and navigation. However, it also requires more setup and additional tools compared with a simple JavaScript website.

## Learning Experience

I found React and TypeScript useful for organizing a larger application. I learned how to use components, props, state, routing and API data.

At first, React was more challenging because I needed to understand its structure and development tools. After practising, I became more comfortable working with it.

## Recommendation

For a small website, traditional HTML, CSS and JavaScript can be a simple choice. For a larger application with reusable components and more interactive features, I would recommend React.