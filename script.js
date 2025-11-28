async function runPython() {
    // Loads pyodide, then installs pillow
    if (!window.pyodide) {
        window.pyodide = await loadPyodide();
        await pyodide.loadPackage("micropip");
        await pyodide.runPythonAsync("import micropip; await micropip.install('pillow')");
    }

    // Generates base64 encoded skin
    let base64 = await pyodide.runPythonAsync(`
            from PIL import Image
            import random, io, base64

            img = Image.new('RGBA', (64, 64), (0, 0, 0, 0))

            pixels = [[8, 24, 0], [8, 24, 1], [8, 24, 2], [8, 24, 3], [8, 24, 4], [8, 24, 5], [8, 24, 6], [8, 24, 7], [0, 32, 8], [0, 32, 9], [0, 32, 10], [0, 32, 11], [0, 32, 12], [0, 32, 13], [0, 32, 14], [0, 32, 15], [4, 12, 16], [4, 12, 17], [4, 12, 18], [4, 12, 19], [20, 36, 16], [20, 36, 17], [20, 36, 18], [20, 36, 19], [44, 52, 16], [44, 52, 17], [44, 52, 18], [44, 52, 19], [0, 56, 20], [0, 56, 21], [0, 56, 22], [0, 56, 23], [0, 56, 24], [0, 56, 25], [0, 56, 26], [0, 56, 27], [0, 56, 28], [0, 56, 29], [0, 56, 30], [0, 56, 31], [20, 28, 48], [20, 28, 49], [20, 28, 50], [20, 28, 51], [36, 44, 48], [36, 44, 49], [36, 44, 50], [36, 44, 51], [16, 48, 52], [16, 48, 53], [16, 48, 54], [16, 48, 55], [16, 48, 56], [16, 48, 57], [16, 48, 58], [16, 48, 59], [16, 48, 60], [16, 48, 61], [16, 48, 62], [16, 48, 63], ]

            for item in pixels:
                for value in range(item[0], item[1]):
                    img.putpixel((value, item[2]), (random.randint(0,255), random.randint(0,255), random.randint(0,255), random.randint(0,255)))

            buf = io.BytesIO()
            img.save(buf, format="PNG")
            buf.seek(0)
            base64.b64encode(buf.read()).decode("utf-8")
            `);

    document.getElementById("myImage").src = "data:image/png;base64," + base64;
    document.getElementById("myImage").style.visibility = "visible";
}