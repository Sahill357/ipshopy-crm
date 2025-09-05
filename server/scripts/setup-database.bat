@echo off
echo.
echo ====================================
echo Lead CRM Database Setup
echo ====================================
echo.

echo Running database setup script...
echo Please enter your MySQL root password when prompted.
echo.

REM Try different common MySQL paths
if exist "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" (
    "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p < scripts\manual-db-setup.sql
) else if exist "C:\Program Files\MySQL\MySQL Server 5.7\bin\mysql.exe" (
    "C:\Program Files\MySQL\MySQL Server 5.7\bin\mysql.exe" -u root -p < scripts\manual-db-setup.sql
) else if exist "C:\xampp\mysql\bin\mysql.exe" (
    "C:\xampp\mysql\bin\mysql.exe" -u root -p < scripts\manual-db-setup.sql
) else if exist "C:\wamp64\bin\mysql\mysql8.0.31\bin\mysql.exe" (
    "C:\wamp64\bin\mysql\mysql8.0.31\bin\mysql.exe" -u root -p < scripts\manual-db-setup.sql
) else (
    echo MySQL not found in common locations.
    echo Please run this command manually:
    echo mysql -u root -p ^< scripts\manual-db-setup.sql
    echo.
    echo Or add MySQL to your PATH environment variable.
)

echo.
echo ====================================
echo Setup Complete!
echo ====================================
echo.
echo Now run: npm run db:test
echo.
pause