import pathlib as P
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    for w in [1440, 390, 320, 768]:
        t = b.new_page(viewport={'width': w, 'height': 1000})
        err = []
        t.on('pageerror', lambda e: err.append(str(e)))
        t.set_default_timeout(30000)
        t.goto(P.Path('LAST-FLEX.html').resolve().as_uri())


        def click(k):
            t.locator('[data-act="' + k + '"]').first.click()


        def check():
            assert t.evaluate('document.documentElement.scrollWidth<=innerWidth')
            assert not err, err


        assert 'ONE PICK' in t.locator('.story h2').inner_text()
        check()
        assert t.locator('.map button').count() == 30
        assert t.locator('.map .fail').count() == 6
        t.locator('.map .focus').click()
        click('step0')
        click('next')
        click('step1')
        click('step2')
        assert t.locator('.stage svg').get_attribute('aria-label') == '0 valid lineups'
        click('swap')
        assert t.locator('.stage svg').get_attribute('aria-label') == '3 valid lineups'
        assert t.locator('.events div').count() == 20
        check()
        click('replies')
        click('row0')
        click('mode')
        for i in range(1, 6):
            t.select_option('#game', str(i))
            check()
        click('mode')
        click('history')
        t.locator('dialog [data-act=edit]').click()
        t.fill('#p0', '')
        click('apply')
        assert t.locator('.status').inner_text()
        click('close')
        click('reset')
        click('restore')
        click('edit')
        t.fill('#notes', 'Vi, Gnar, Rell')
        click('apply')
        click('replies')
        assert '1 seen' in t.locator('.pairs').inner_text()
        click('close')
        check()
        print(w, 'pass')
    b.close()
