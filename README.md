# @underwriters-labs/design-system

> One UL Design System - built in SCSS.

## Documentation

The main source of information on the design system is located at
https://designsystem.ul.com.

See our [Storybook website][docs] for the HTML reference on the components the
system has. [More info on storybook.](STORYBOOK.md)

If you wish to contribute to the design system, see the
[Design System](https://designsystem.ul.com/) site contributions section. If you're implementing
a designed component then see the [CONTRIBUTING](CONTRIBUTING.md) document.

----
## Installation

Before installing, ensure you have a Personal Access Token from GitHub with
`read:packages` permissions, and with SSO enabled. Here are the steps to create
one:

1. Navigate to [Personal Access Tokens on
   GitHub](https://github.com/settings/tokens).
2. Press "Generate a new token". (Use the classic tokens, not fine grained).
3. Give you token a note/name so you'll recognise it in future.
4. Check the `read:packages` scope.
5. Press "Generate the token".
6. You'll be redirected to your list of tokens. Save the highlighted token
   somewhere safe. **You won't be able to see it again**.
7. Press "Enable SSO".

Next, you'll need to configure your package manager (`NPM`, `Yarn1` or `Yarn2`). Either create or add the following to the appropriate config file for the package manager you're using, and replace `YOUR_TOKEN` with the token from step 6 above.

for NPM `.npmrc`
```conf
registry=https://registry.npmjs.org
//npm.pkg.github.com/:_authToken=YOUR_TOKEN
@underwriters-labs:registry = https://npm.pkg.github.com
always-auth = true
```

for Yarn1 `.npmrc`
```conf
registry=https://registry.yarnpkg.com/
//npm.pkg.github.com/:_authToken=YOUR_TOKEN
@underwriters-labs:registry = https://npm.pkg.github.com
always-auth = true
```

for Yarn2 `.yarnrc.yml`
```yml
npmScopes:
  underwriters-labs:
    npmAlwaysAuth: true
    npmAuthToken: YOUR_TOKEN
    npmRegistryServer: https://npm.pkg.github.com
```

Then, add the component library package using `npm`

```bash
npm install @underwriters-labs/design-system
```

or `yarn`
```bash
yarn add @underwriters-labs/design-system
```
----
## Usage

To use the design system directly into your Node application, add it to your
SCSS entry file:

```scss
@import '@underwriters-labs/design-system';
```

### Global scope pollution

By default, element-level rules are not defined, to reduce the risk of causing
visual regression on your own product. You can opt in to enabling these rules by
flipping the switch variable off before importing the SCSS file:

```scss
$noglobal: false;

@import '@underwriters-labs/design-system';
```

If you're using Dart Sass, use the `@use` rule:

```scss
@use '@underwriters-labs/design-system' as ul with ($noglobal: false);
```

### Prefixing

All rules are prefixed by default with `ul-`. If you wish to change the
prefix, declare it before importing the SCSS file:

```scss
$prefix: 'my-prefix-';

@import '@underwriters-labs/design-system';
```

If you're using Dart Sass, use the `@use` rule:

```scss
@use '@underwriters-labs/design-system' as ul with ($prefix: 'my-prefix-');
```

### Customization

If your product is transitioning into the OULDS and requires some level of
customization before committing 100%, you can customize some of the variables
defined in the library so it adapts to your product's current branding. See the
[full list of variables][variables] here.

Here's an example for changing the primary colors:

```scss
@use '@underwriters-labs/design-system' as ul with (
  $primary: #27D9D3,
  $primary-hover: lighten(#27D9D3, 10%)
  $primary-pressed: darken(#27D9D3, 10%)
);
```

----
## Testing `design-system` locally

This documentation is written from the perspective of an Angular application but can be adapted to suit your environment.

### 1. Remove package dependency to `design-system`

In your `package.json` file, remove `@underwriters-labs/design-system` from the dependencies section. Run `npm prune` to remove the package from the generated `package-lock.json` file.

### 2. Clone the `design-system` repository

Checkout the branch you want to test locally

### 3. Replace package references to local references

In your SCSS entry file (e.g. `styles.scss`) replace the package reference with a reference to your local `design-system/index.css` file. The exact path with depend on your folder hierarchy.

```
// @import '~@underwriters-labs/design-system';
@import '../../../design-system/index.css';

// or if you want to import specific file 
@import '../../../design-system/components/label.css';
```

If you are also importing the package in other SCSS files then you will also need to replace that import with the local reference.

### 4. Run and test

Run your application to ensure any changes work as expected and no breaking changes have been introduced.

[docs]: https://underwriters-labs.github.io/design-system