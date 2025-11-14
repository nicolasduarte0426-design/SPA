# PROCESO
## ¿Como se realizo?
### primero que nada tenemos q installar react con el siguiente comando:
#### npm create vite@latest sena-reglamento-spa -- --template react
### Despues de esto creamos los archivos de los documentos que son los siguientes
## Header
#### Quise empezar por darle la bienvenida al usuario. El Header funciona como la cabecera de la aplicación: muestra el título principal y le da identidad a toda la interfaz. En lugar de que la app empiece bruscamente se puede decir, el Header crea un inicio claro y agradable. Además, al tenerlo como un componente separado, puedo modificar el estilo o el texto desde un solo lugar sin dañar el resto de la estructura.

## CardInfo
#### Luego añadí un componente tipo tarjeta llamado CardInfo. Este componente sirve para mostrar información de manera limpia y ordenada, sin llenar el proyecto de texto suelto por todas partes. La gracia de este componente es que es reutilizable. si más adelante quiero mostrar mensajes, tips, advertencias o datos adicionales, solo debo usar otra CardInfo y ya. Esto evita duplicar código y ayuda a mantener el proyecto mucho más organizado.

## Footer
#### Finalmente, sentí que la app necesitaba un cierre visual, algo que marcara el final de la página. Por eso agregué un Footer. Aunque parece simple, hace que todo se vea más profesional. Aquí puedo poner créditos, enlaces o incluso información de contacto si algún día el proyecto crece. También permite que la pantalla no termine abruptamente después de las tarjetas, lo que hace que la interfaz se sienta más completa y equilibrada.

### estos tres componentes hacen que la aplicación se sienta más completa, más cuidada y sobre todo más fácil de mantener. No afectan la lógica que ya tenías, pero sí ordenan mejor la estructura y preparan el proyecto para crecer sin desorganizarse.
