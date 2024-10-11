# Viewing and updating Storybook

See our [Storybook website][docs] for the HTML reference on the components the system has.

## Building locally

You should build storybook locally if you're making changes so you can test before creating a PR.

Assuming you've cloned the repository locally, and checkout out your branch.

```
yarn build
```

will build everything. Alternatively

```
yarn build-storybook
```

will just (re)build the Storybook. Once built you can serve it up from your local machine by running

```
yarn storybook
```

This should then open Storybook in your browser. Storybook will show a couple of URLs in the terminal, one localhost, and one with your local IP address. By default it will try to open the localhost address, which may not always work. If that's the case just use the full IP address instead.

Once you're done just Ctrl-c to quit the Storybook server.

## Updating

Each component in the design system should have a folder in the `storybook` folder in the repository.

Each component will typically have a single `.ts` file under `src\stories`, with this structure

```js
export default {
  title: 'Badges'
};

export const Default = () => `
<span class="ul-badge">
  11k
</span>
`;

export const PrimaryLight = () => `
<span class="ul-badge -primary-light">
  11k
</span>
`;

// ...
```

which will appear as

![Storybook navigation](doc-assets/storybook.png)

## Components Documentation

The storybook entry for a component should demonstrate:
* the code for typical usage
* all the variations of the component
* all states the component can be in

[docs]: https://underwriters-labs.github.io/design-system
