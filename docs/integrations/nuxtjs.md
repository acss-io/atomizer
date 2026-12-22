---
description: A simple guide to setup Atomizer with Nuxt.
layout: docs
section: docs
title: NuxtJS
---

## Create a new project

If you do not have a project setup already, you can create a new one using Nuxt's [Installation](https://nuxt.com/docs/getting-started/installation) guide.

```shell
npm create nuxt@latest my-app
cd my-app
```

## Install the module

[nuxt-atomizer](https://github.com/dword-design/nuxt-atomizer) is a third party module that adds Atomizer CSS framework support to your Nuxt app. Install it with the Nuxt CLI, which also adds it to the `modules` list in your `nuxt.config.ts` file.

```shell
npx nuxi module add nuxt-atomizer
```

## Configure Atomizer (optional)

The module finds Atomizer classes in the files that Nuxt builds, so no `content` list is needed. To customize Atomizer, such as with custom values and breakpoints, add an `atomizer` key to your `nuxt.config.ts` file.

```js
export default defineNuxtConfig({
    modules: ['nuxt-atomizer'],
    atomizer: {
        custom: {
            brandColor: '#0280ae',
        },
    },
});
```

You can also put the same options in an `./atomizer.config.js` file. See the [nuxt-atomizer README](https://github.com/dword-design/nuxt-atomizer#options) for details.

## Start your build process

Run your build setup as configured in your project's `./package.json`:

```shell
npm run dev
```

## Begin using Atomizer

Start adding Atomizer classes to your code base, for example in `./app/app.vue`:

```html
<template>
    <h1 class="Fw(b) Fz(2rem) C(brandColor)">Welcome!</h1>
</template>
```
