import sys
from _helper import *
with open_page() as pg:
    upload(pg); pg.click("#tabIcon"); pg.click("button[data-mask=circle]"); pg.wait_for_timeout(400)
    pg.locator("#cropCard").screenshot(path=sys.argv[1])
