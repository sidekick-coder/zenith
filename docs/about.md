# About

Zenith is a framework engine to build apps oriented to plugins

## Not a CMS

Zenith is not really a CMS

He would be in a more lower layer than a cms since it handles more lower level things like migrations, database, client pages, etc...

But with the right plugins, you can setup a CMS using zenith if you want to

## Zenith vs Wordpress

When comparing like Wordpress, zenith have more flexibility while developing

Since plugins can interact with low level core features like migrations, database, client pages, etc...

You can instead work with `post types` and `custom fields` 

You can just directly create a table with the fields and a page for it in the way you want

## Zenith vs Nuxt

When comparing to Nuxt, zenith would be a layer above 

This is because plugins can come with a whole set of admin pages and features ready to use

While in Nuxt you would have to create the pages and features yourself

that sits in the middle ground between something like **Nuxt** and **Wordpress**. 

## The idea

In resume the main goal where these:

- create apps fast 
- javascript/typescript
- vuejs
- have a good DX 
- have a good UI
- common features easily added via plugins
- easy to update plugins
- allow plugins to use npm packages and/or other dependencies 
- allow plugins to have their own database tables and logic 
- allow plugins to have their own UI and routes
- allow communication between plugins
- docker friendly
- and others

Basically I wanted to be able to create a new app easily without any limitations and also be able to create plugins that can be shared and used in other apps without any problem.

## Who is it for?

For now changes are very `WILD` and things break a lot, so I would recommend to only people that are curious about the project and want to see how it evolves
