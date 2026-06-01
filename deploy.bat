@echo off
echo ========================================================
echo Portfolio Deployment Script for Supraja Rikka
echo ========================================================
echo.

echo 1. Copying AI-generated images...
node copy_images.js
if %errorlevel% neq 0 (
    echo [ERROR] Failed to copy images. Make sure Node.js is installed.
    pause
    exit /b %errorlevel%
)
echo Images copied successfully!
echo.

echo 2. Initializing Git Repository...
git init
echo.

echo 3. Adding files to Git...
git add .
echo.

echo 4. Committing changes...
git commit -m "Initial portfolio release with Java/Spring projects"
echo.

echo 5. Setting up GitHub connection...
REM Remove existing remote if it exists
git remote remove origin 2>nul
git branch -M main
git remote add origin https://github.com/suprajaRikka/portfolio.git
echo.

echo 6. Pushing to GitHub...
git push -u origin main
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Failed to push to GitHub. 
    echo Please make sure you have created an empty repository named "portfolio" 
    echo on your GitHub account at https://github.com/suprajaRikka !
    pause
    exit /b %errorlevel%
)

echo.
echo ========================================================
echo SUCCESS! Your portfolio has been pushed to GitHub!
echo ========================================================
echo.
echo To make it live, go to:
echo https://github.com/suprajaRikka/portfolio/settings/pages
echo and set the Build Branch to 'main'.
echo.
pause
