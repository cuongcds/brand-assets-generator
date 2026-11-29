from _helper import *

PIXEL_JS = """async ([name]) => {
  const blob = await window.__zip.file(name).async('blob');
  const bmp = await createImageBitmap(blob);
  const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height;
  const x = c.getContext('2d'); x.drawImage(bmp, 0, 0);
  return Array.from(x.getImageData(1, 1, 1, 1).data);
}"""

with open_page() as pg:
    pg.evaluate("window.saveAs = (blob) => { window.__blob = blob; }")
    upload(pg)
    check(pg.is_visible("#iconBgOptions"), "app background row visible in the result column from the start")
    check(pg.evaluate("(() => { const r=document.getElementById('iconBgOptions'); return r.previousElementSibling.id==='ctxPreview' && r.nextElementSibling.tagName==='DETAILS'; })()"), "row sits between in-context previews and technical details")
    check(not pg.locator("#cropCard #iconBgOptions").count(), "no longer inside the crop card")
    pg.click("#tabIcon"); pg.wait_for_timeout(400)
    pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(300)

    def export_zip():
        pg.evaluate("window.__blob = null")
        pg.evaluate("generateAndDownloadZip()")
        pg.wait_for_function("window.__blob !== null", timeout=30000)
        pg.evaluate("window.__zip = null; JSZip.loadAsync(window.__blob).then(z => { window.__zip = z; })")
        pg.wait_for_function("!!window.__zip", timeout=10000)

    def px(name):
        return pg.evaluate(PIXEL_JS, [name])

    export_zip()
    check(px("images/appstore-1024x1024.png") == [255, 255, 255, 255], "default: App Store corner white")
    check(px("images/icon.png")[3] == 0, "transparent icon.png untouched")

    pg.evaluate("setIconBg('#ff0000')"); pg.wait_for_timeout(300)
    check(pg.inner_text("#iconBgHex") == "#FF0000", "hex label updates")
    export_zip()
    check(px("images/appstore-1024x1024.png") == [255, 0, 0, 255], "App Store corner uses chosen color")
    check(px("images/apple-touch-icon.png") == [255, 0, 0, 255], "Apple Touch is opaque with chosen color")
    check(px("images/icon.png")[3] == 0, "plain icon.png stays transparent")
    check(px("images/android-chrome-512x512.png") == [255, 0, 0, 255] and px("images/android-chrome-192x192.png") == [255, 0, 0, 255], "Android Chrome icons use chosen color")
    xml = pg.evaluate("window.__zip.file('icons/android/res/values/ic_launcher_background.xml').async('string')")
    check("#FF0000" in xml, f"adaptive background color: {xml.strip()[-40:]}")
    check(px("icons/ios/AppIcon.appiconset/Icon-App-60x60@3x.png") == [255, 0, 0, 255], "iOS set uses chosen color")
    check(px("icons/web/icon-maskable-512x512.png") == [255, 0, 0, 255], "maskable uses chosen color")
    check(px("icons/web/icon-192x192.png")[3] == 0, "plain web icons stay transparent")

    # live previews follow the color
    c = pg.evaluate("""async () => { const i=new Image(); i.src=document.getElementById('preview_appstore').src; await i.decode();
        const c=document.createElement('canvas'); c.width=c.height=4; const x=c.getContext('2d'); x.drawImage(i,0,0,4,4); return Array.from(x.getImageData(0,0,1,1).data); }""")
    check(c[0] > 240 and c[1] < 20 and c[2] < 20, f"App Store preview is red {c}")
    c = pg.evaluate("""async () => { const i=new Image(); i.src=document.getElementById('ctx_ios').src; await i.decode();
        const c=document.createElement('canvas'); c.width=c.height=4; const x=c.getContext('2d'); x.drawImage(i,0,0,4,4); return Array.from(x.getImageData(0,0,1,1).data); }""")
    check(c[0] > 240 and c[1] < 20 and c[2] < 20, f"iOS mockup is red {c}")

    a = pg.evaluate("""async () => { const i=new Image(); i.src=document.getElementById('preview_android').src; await i.decode();
        const c=document.createElement('canvas'); c.width=c.height=4; const x=c.getContext('2d'); x.drawImage(i,0,0,4,4); return Array.from(x.getImageData(0,0,1,1).data); }""")
    check(a[0] > 240 and a[1] < 20 and a[2] < 20, f"Android preview in technical details is red {a}")

    pg.click("#iconBgReset"); pg.wait_for_timeout(300)
    check(pg.input_value("#iconBg") == "#ffffff" and pg.inner_text("#iconBgHex") == "#FFFFFF", "reset restores white")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

with open_page(lang="vi") as pg:
    upload(pg); pg.click("#tabIcon")
    check(pg.text_content("label[for=iconBg]").strip() == "Nền ứng dụng:", "VI label")
