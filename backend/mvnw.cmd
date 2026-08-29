@echo off
SET MVN_HOME=%USERPROFILE%\.m2\wrapper\dists\apache-maven-3.9.6
IF EXIST "%MVN_HOME%\bin\mvn.cmd" GOTO RUN
echo Downloading Maven 3.9.6 first time...
mkdir "%MVN_HOME%" 2>nul
powershell -Command "Invoke-WebRequest -Uri 'https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.6/apache-maven-3.9.6-bin.zip' -OutFile '%TEMP%\maven.zip'"
powershell -Command "Expand-Archive -Path '%TEMP%\maven.zip' -DestinationPath '%TEMP%\mvn_ex' -Force"
xcopy /E /I /Q "%TEMP%\mvn_ex\apache-maven-3.9.6\*" "%MVN_HOME%\" >nul
:RUN
"%MVN_HOME%\bin\mvn.cmd" %*
