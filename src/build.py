# Makes Runway-Manager.html (everything in one page) and Runway-Manager.exe.  Needs: pip install ziglang
import base64, os, re, subprocess, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
NAME, PAGE, TITLE = 'Runway-Manager', 'runway.html', 'Runway Manager'
rd = lambda f: open(f, encoding='utf-8').read()

h = rd(PAGE)
h = re.sub(r'<link rel="stylesheet" href="(\w+\.css)">', lambda m: '<style>\n' + rd(m[1]) + '</style>', h)
h = re.sub(r'<script src="(\w+\.js)"></script>', lambda m: '<script>\n' + rd(m[1]).replace('</script', '<\\/script') + '</script>', h)
icon = base64.b64encode(open(NAME + '.png', 'rb').read()).decode()
h = h.replace('</title>', '</title><link rel="icon" type="image/png" href="data:image/png;base64,' + icon + '">', 1)
open(NAME + '.html', 'w', encoding='utf-8', newline='').write(h)

zig = [sys.executable, '-m', 'ziglang']
subprocess.run(zig + ['rc', '/fo', 'app.res', 'app.rc'], check=True)
if os.path.exists('wind.cpp'):
    subprocess.run(zig + ['c++', '-target', 'x86-windows-gnu', '-municode', '-Os', '-s', '-std=c++17', '-fno-exceptions', '-fno-rtti', '-Wl,--subsystem,windows', 'wind.cpp', 'app.res'] + ['-l' + x for x in 'gdiplus wininet shell32 advapi32 user32 gdi32 ole32'.split()] + ['-o', NAME + '.exe'], check=True)
else:
    open('name.h', 'w').write('#define APP_FILE L"%s"\n#define APP_TITLE L"%s"\n' % (NAME, TITLE))
    subprocess.run(zig + ['cc', '-target', 'x86-windows-gnu', '-municode', '-Os', '-s', '-Wl,--subsystem,windows', 'app.c', 'app.res', '-lshell32', '-ladvapi32', '-luser32', '-lole32', '-o', NAME + '.exe'], check=True)
print(NAME + '.html', NAME + '.exe')
