@echo off
echo ================================
echo    Face Mood App - Launcher
echo ================================
echo.

:menu
echo Choose an option:
echo 1. Install dependencies
echo 2. Start Metro bundler
echo 3. Run on Android
echo 4. Clean and rebuild
echo 5. Exit
echo.
set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" goto install
if "%choice%"=="2" goto metro
if "%choice%"=="3" goto android
if "%choice%"=="4" goto clean
if "%choice%"=="5" goto end

echo Invalid choice. Please try again.
echo.
goto menu

:install
echo Installing dependencies...
call npm install
echo.
echo Dependencies installed!
echo.
pause
goto menu

:metro
echo Starting Metro bundler...
echo Press Ctrl+C to stop
call npm start
pause
goto menu

:android
echo Running on Android...
call npm run android
pause
goto menu

:clean
echo Cleaning project...
cd android
call gradlew clean
cd ..
echo Cleaning complete! Now installing dependencies...
call npm install
echo Done!
pause
goto menu

:end
echo Goodbye!
exit
