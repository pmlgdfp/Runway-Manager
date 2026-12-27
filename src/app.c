// Opens the page that is stored inside this program in its own window (Microsoft Edge or Google Chrome in app mode).
// The page is written to %LOCALAPPDATA%\RadarTools, where the Radar Tools plugin for EuroScope also leaves its live data.
// Usage:  Airport-Wind.exe [ICAO]      e.g.  Airport-Wind.exe EDDF
#define WIN32_LEAN_AND_MEAN
#ifndef UNICODE
#define UNICODE
#endif
#ifndef _UNICODE
#define _UNICODE
#endif
#include <windows.h>
#include <shellapi.h>
#include <shlobj.h>
#include "name.h"                       // APP_FILE, APP_TITLE

static void cat(WCHAR *d, const WCHAR *s, int max) { int n = lstrlenW(d); while (*s && n < max - 1) d[n++] = *s++; d[n] = 0; }

static BOOL save(const WCHAR *path, const char *data, DWORD size) {      // writes the page only when it changed
    HANDLE h = CreateFileW(path, GENERIC_READ, FILE_SHARE_READ, 0, OPEN_EXISTING, 0, 0);
    if (h != INVALID_HANDLE_VALUE) {
        BOOL same = GetFileSize(h, 0) == size; static char b[65536]; DWORD at = 0, n = 0;
        while (same && at < size && ReadFile(h, b, sizeof b, &n, 0) && n) { for (DWORD i = 0; i < n; i++) if (b[i] != data[at + i]) { same = FALSE; break; } at += n; }
        CloseHandle(h); if (same && at == size) return TRUE;
    }
    h = CreateFileW(path, GENERIC_WRITE, 0, 0, CREATE_ALWAYS, FILE_ATTRIBUTE_NORMAL, 0); if (h == INVALID_HANDLE_VALUE) return FALSE;
    DWORD w = 0; BOOL ok = WriteFile(h, data, size, &w, 0) && w == size; CloseHandle(h); return ok;
}

static BOOL browser(const WCHAR *exe, WCHAR *out) {                      // where Windows says the browser is installed
    WCHAR k[200] = L"SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\App Paths\\"; cat(k, exe, 200); HKEY root[2] = { HKEY_LOCAL_MACHINE, HKEY_CURRENT_USER };
    for (int i = 0; i < 2; i++) { DWORD n = MAX_PATH * sizeof(WCHAR); if (RegGetValueW(root[i], k, 0, RRF_RT_REG_SZ, 0, out, &n) == ERROR_SUCCESS && GetFileAttributesW(out) != INVALID_FILE_ATTRIBUTES) return TRUE; }
    return FALSE;
}

static void url(const WCHAR *path, WCHAR *out, int max) {                // file path -> file:/// address (UTF-8, percent-encoded)
    char u[MAX_PATH * 4]; WideCharToMultiByte(CP_UTF8, 0, path, -1, u, sizeof u, 0, 0); int n = 0; out[0] = 0; cat(out, L"file:///", max); n = lstrlenW(out); const char *hx = "0123456789ABCDEF";
    for (unsigned char *p = (unsigned char *)u; *p && n < max - 4; p++) {
        if (*p == '\\') out[n++] = '/'; else if ((*p >= 'a' && *p <= 'z') || (*p >= 'A' && *p <= 'Z') || (*p >= '0' && *p <= '9') || *p == '/' || *p == ':' || *p == '-' || *p == '_' || *p == '.') out[n++] = *p; else { out[n++] = '%'; out[n++] = hx[*p >> 4]; out[n++] = hx[*p & 15]; }
    }
    out[n] = 0;
}

int WINAPI wWinMain(HINSTANCE me, HINSTANCE prev, PWSTR args, int show) {
    (void)prev; (void)show; WCHAR dir[MAX_PATH], page[MAX_PATH], exe[MAX_PATH], link[2048], cmd[4096];
    HRSRC r = FindResourceW(me, L"PAGE", RT_RCDATA); const char *data = r ? LockResource(LoadResource(me, r)) : 0;
    if (!data || SHGetFolderPathW(0, CSIDL_LOCAL_APPDATA | CSIDL_FLAG_CREATE, 0, 0, dir) != S_OK) { MessageBoxW(0, L"The program is damaged. Please download it again.", APP_TITLE, MB_ICONERROR); return 1; }
    cat(dir, L"\\RadarTools", MAX_PATH); CreateDirectoryW(dir, 0); lstrcpyW(page, dir); cat(page, L"\\" APP_FILE L".html", MAX_PATH);
    if (!save(page, data, SizeofResource(me, r))) { MessageBoxW(0, L"The page could not be written to your AppData folder.", APP_TITLE, MB_ICONERROR); return 1; }
    url(page, link, 2000); while (*args == ' ' || *args == '"') args++;
    int n = 0; while ((args[n] >= 'a' && args[n] <= 'z') || (args[n] >= 'A' && args[n] <= 'Z')) n++; if (n == 4) { args[4] = 0; cat(link, L"#", 2048); cat(link, args, 2048); }
    const WCHAR *B[] = { L"msedge.exe", L"chrome.exe", L"brave.exe", L"vivaldi.exe" };
    for (int i = 0; i < 4; i++) if (browser(B[i], exe)) {
        STARTUPINFOW si = { sizeof si }; PROCESS_INFORMATION pi; cmd[0] = 0; cat(cmd, L"\"", 4096); cat(cmd, exe, 4096); cat(cmd, L"\" --app=\"", 4096); cat(cmd, link, 4096); cat(cmd, L"\"", 4096);
        if (CreateProcessW(exe, cmd, 0, 0, FALSE, 0, 0, dir, &si, &pi)) { CloseHandle(pi.hThread); CloseHandle(pi.hProcess); return 0; }
    }
    if ((INT_PTR)ShellExecuteW(0, L"open", page, 0, dir, SW_SHOWNORMAL) <= 32) { MessageBoxW(0, L"No web browser was found.", APP_TITLE, MB_ICONERROR); return 1; }   // any other browser: a normal tab
    return 0;
}
