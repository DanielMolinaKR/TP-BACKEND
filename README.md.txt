
abrir sql en consola: 	mysql -u usuario_db -p usuarios_db
password: DaniKReady94

url del puerto para poder ver el ejs: http://localhost:3000/

Ejemplo del uso del CURL en thunder client:

REGISTRAR:  

   en la URL, poner el metodo "POST" y esta url: http://localhost:3000/api/auth/register 
   en el header colocar: "Content-Type" y en value: "application/json"   (sin las comillas) 
   en el body poner los datos del usuario= {"name":"Juan","email":"juan@ej.com","password":"123456"}

LOGIN (obtendrás token):

   en la URL, poner el metodo "POST" y esta url: http://localhost:3000/api/auth/login 
   en el header colocar: "Content-Type" y en value: "application/json" 	 (sin las comillas)
   en el body poner los datos del usuario= {"email":"juan@ej.com","password":"123456"}
   si sale todo bien, se generara un token para el usuario, hay que guardarlo a dicho token y no perderlo

eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NiwiZW1haWwiOiJqdWFuQGVqLmNvbSIsImlhdCI6MTc1NTM5MTYyMCwiZXhwIjoxNzU1NDc4MDIwfQ.glUnv_34SGm0l2TkVszu41pzXmhgmnBXbzjpIt3KXEo

GET ME (requiere token):

     en la URL, poner el metodo "GET" y esta url: http://localhost:3000/api/users/me 
     en el header colocar: "Authorization" y en value: "Bearer TU_TOKEN_AQUI"	(sin las comillas)


ACTUALIZAR:

     en la URL, poner el metodo "PUT" y esta url: http://localhost:3000/api/users/me 
     en el header colocar: "Authorization" y en value: "Bearer TU_TOKEN_AQUI" 
     en el header colocar: "Content-Type" y en value: "application/json" 
     en el body poner los datos del usuario a actualizar= {"name":"Nuevo Nombre"}
  
ELIMINAR:

     en la URL, poner el metodo "DELETE" y esta url: http://localhost:3000/api/users/me 
     en el header colocar: "Authorization" y en value: "Bearer TU_TOKEN_AQUI"







