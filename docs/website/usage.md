# Using Set Tag Order

Set Tag Order adds the same ordering control to both WordPress editors. The order is stored on the post, so it survives switching editors.

## Reordering Tags

In the Block Editor, drag the handle beside a tag and release it over another tag. Press Escape to cancel a drag. In the Classic Editor, drag the tag itself. You can also use the up and down arrow buttons in either editor.

Choose **Sort A–Z** to alphabetize the list. If the order changes, **Undo Sort** restores the previous order. Use it before you move, add or remove a tag or leave the editor.

Reordering, adding, and removing tags are announced to screen readers, and the reorder buttons carry accessible labels.

## Block Editor

The ordering panel appears alongside the post's other tag controls. It follows the editor colour scheme rather than using fixed greys, so it does not look out of place in dark mode.

Set Tag Order supports the always-iframed editor introduced in WordPress 7.1.

## Classic Editor

The custom tag box supports creating new tags directly, as well as reordering existing ones.

If you used the Classic Editor before 1.2.0, note that tag order synchronisation on load never actually ran: it required a nonce WordPress does not issue. That is fixed, so an existing order now loads correctly.

## Adding And Removing Tags

Tag order stays in step as tags are added and removed, rather than drifting out of the order you set. Order metadata saved by older versions of the plugin is preserved on upgrade.

## Where The Order Applies

The order applies wherever the plugin renders tags, including the core `post-terms` block. See [Theme Integration](theme-integration.md) for how output is built and how to hook into it.

---

[← Getting Started](getting-started.md) | [Documentation Home](index.md) | [Theme Integration →](theme-integration.md)
