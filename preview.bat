@echo off
REM Simple script to preview your APK download website locally on Windows

echo ================================================
echo    APK Download Website - Local Preview
echo ================================================
echo.

REM Try Python 3 first
where python3 >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] Python 3 found
    echo.
    echo Starting local server...
    echo.
    echo Your website will be available at:
    echo   http://localhost:8000/
    echo   http://localhost:8000/download.html
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    echo ================================================
    echo.
    python3 -m http.server 8000
    goto :end
)

REM Try Python 2
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] Python found
    echo.
    echo Starting local server...
    echo.
    echo Your website will be available at:
    echo   http://localhost:8000/
    echo   http://localhost:8000/download.html
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    echo ================================================
    echo.
    python -m SimpleHTTPServer 8000
    goto :end
)

REM Python not found
echo [ERROR] Python not found
echo.
echo Please install Python:
echo   Download from: https://www.python.org/downloads/
echo.
echo Make sure to check "Add Python to PATH" during installation!
echo.
echo Alternatives:
echo   - Use VS Code with Live Server extension
echo   - Use: npx serve (if Node.js installed)
echo   - Use: php -S localhost:8000 (if PHP installed)
echo.
pause

:end
