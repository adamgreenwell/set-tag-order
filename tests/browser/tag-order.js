// Run with playwright-cli run-code --filename=tests/browser/tag-order.js.
// Use a disposable English post with exactly Amber, Blue, Coral and Dune.
// Open Tag Order with the tags in alphabetical order, then run once in
// the Block Editor and again in Classic on the same post. Both runs save.
async page => {
    const classic = await page.locator('#sortable-tags').isVisible();
    const button = name => page.getByRole('button', {name, exact: true});
    const names = page.locator(classic ? '#sortable-tags .settagord-tag-name' : '.settagord-panel__name');
    const check = async (expected, undo = false) => {
        await button(undo ? 'Undo Sort' : 'Sort A–Z').waitFor({timeout: 3000});
        const actual = (await names.allTextContents()).join(',');
        if (actual !== expected) throw new Error('Expected ' + expected + ', got ' + actual);
        if (classic) {
            const ids = await names.evaluateAll(nodes => nodes.map(n => n.closest('li').dataset.tagId).join(','));
            for (const id of ['tag-order-input', 'post-tags-input']) {
                if (await page.locator('#' + id).inputValue() !== ids) throw new Error(id + ' out of sync');
            }
        }
    };
    const drag = async (from, to, cancel = false) => {
        const handles = page.locator('.settagord-panel__handle');
        await handles.nth(from).scrollIntoViewIfNeeded();
        const start = await handles.nth(from).boundingBox();
        const end = await names.nth(to).boundingBox();
        await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
        await page.mouse.down();
        await page.mouse.move(end.x + 5, end.y + end.height / 2, {steps: 12});
        if (cancel) await page.keyboard.press('Escape');
        await page.mouse.up();
    };
    const alpha = 'Amber,Blue,Coral,Dune';
    const custom = 'Dune,Amber,Blue,Coral';
    if (!classic) {
        await check(alpha);
        await button('Sort A–Z').click();
        await check(alpha);
        await drag(3, 0, true);
        await check(alpha);
        await drag(3, 0);
        await check(custom);
        await drag(0, 3);
        await check(alpha);
        await drag(3, 0);
    }
    await check(custom);
    await button('Sort A–Z').click();
    await check(alpha, true);
    await button('Undo Sort').press('Enter');
    await check(custom);
    await button('Sort A–Z').click();
    await button('Move Amber down').press('Enter');
    await check('Blue,Amber,Coral,Dune');
    await button('Move Amber up').click();
    if (classic) {
        await button('Move Coral up').click();
        await button('Sort A–Z').click();
        await button('Undo Sort').click();
        await check('Amber,Coral,Blue,Dune');
    } else {
        await drag(3, 0);
        await button('Sort A–Z').click();
        await button('Undo Sort').click();
        await check(custom);
    }
    await button(classic ? 'Update' : 'Save').click({timeout: 4000});
    if (!classic) await page.waitForFunction(() => !wp.data.select('core/editor').isEditedPostDirty());
    await page.reload();
    const expected = classic ? 'Amber,Coral,Blue,Dune' : custom;
    await check(expected);
    const front = await page.context().newPage();
    try {
        const id = new URL(page.url()).searchParams.get('post');
        await front.goto(new URL('/?p=' + id, page.url()).href);
        const links = front.locator('.taxonomy-post_tag a');
        const displayed = (await links.allTextContents()).join(',');
        if (displayed !== expected) throw new Error('Unexpected front-end order: ' + displayed);
        return displayed;
    } finally {
        await front.close();
    }
}
