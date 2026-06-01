@echo off
set "src_pdf=C:\Users\supra\OneDrive\Desktop\Supraja Rikka_SDE.pdf"
set "src_img=C:\Users\supra\.gemini\antigravity-ide\brain\e65aa13b-35d9-40d4-887d-3bb26d85256b\scalable_cloud_core_1780085039543.png"

set "dest_pdf_dir=assets\pdf"
set "dest_img_dir=assets\img\hero"

set "dest_pdf=%dest_pdf_dir%\Supraja_Rikka_Resume.pdf"
set "dest_img=%dest_img_dir%\scalable_cloud_core.png"

echo Syncing your portfolio assets...

if not exist "%dest_pdf_dir%" mkdir "%dest_pdf_dir%"
if not exist "%dest_img_dir%" mkdir "%dest_img_dir%"

if exist "%src_pdf%" (
    copy /Y "%src_pdf%" "%dest_pdf%"
    echo SUCCESS: Resume copied to assets\pdf\Supraja_Rikka_Resume.pdf!
) else (
    echo WARNING: "Supraja Rikka_SDE.pdf" was not found on your Desktop.
)

if exist "%src_img%" (
    copy /Y "%src_img%" "%dest_img%"
    echo SUCCESS: Scalable Cloud Core hero image copied to assets\img\hero\scalable_cloud_core.png!
) else (
    echo WARNING: Could not locate the generated 3D image source.
)

echo.
pause
