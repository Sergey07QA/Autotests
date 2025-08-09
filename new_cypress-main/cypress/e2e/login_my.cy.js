describe('Проверка авторизации', function () {

   it('Верный пароль и верный логин', function () {
        cy.visit('https://login.qa.studio/');  //открываю сайт
        cy.get('#mail').type('german@dolnikov.ru'); //нахожу поле и ввожу верный логин
        cy.get('#pass').type('iLoveqastudio1'); // нахожу и ввожу верный пароль
        cy.get('#loginButton').click(); // нахожу и нажимаю кнопку войти
        cy.get('#messageHeader').contains('Авторизация прошла успешно'); //заголовок соответствует описанию 
        cy.get('#messageHeader').should('be.visible'); // заголовок виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // есть крестик и он виден пользователю
   })


   it('проверка восстановить пароль', function () {
        cy.visit('https://login.qa.studio/');  //открываю сайт
        cy.get('#forgotEmailButton').click(); //нахожу кнопку восстановить пароль и кликаю на нее
        cy.get('#forgotForm').contains('Восстановите пароль'); //заголовок соответствует описанию 
        cy.get('#forgotForm > .header').should('be.visible'); // заголовок виден пользователю
        cy.get('#mailForgot').type('german@dolnikov.ru'); //нахожу поле и ввожу почту
        cy.get('#restoreEmailButton').click() // нахожу кнопку отправить код и нажимаю на нее
        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail'); //заголовок соответствует описанию
        cy.get('#messageHeader').should('be.visible'); // заголовок виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // есть крестик и он виден пользователю

   })

it('Верный верный логин и НЕверный пароль', function () {
        cy.visit('https://login.qa.studio/');  //открываю сайт
        cy.get('#mail').type('german@dolnikov.ru'); //нахожу поле и ввожу верный логин
        cy.get('#pass').type('iLoveqastudio'); // нахожу и ввожу верный пароль
        cy.get('#loginButton').click(); // нахожу и нажимаю кнопку войти
        cy.get('#messageHeader').contains('Такого логина или пароля нет'); //заголовок соответствует описанию 
        cy.get('#messageHeader').should('be.visible'); // заголовок виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // есть крестик и он виден пользователю
   })


   it('Верный НЕверный логин и верный пароль', function () {
        cy.visit('https://login.qa.studio/');  //открываю сайт
        cy.get('#mail').type('german@dolnikv.ru'); //нахожу поле и ввожу верный логин
        cy.get('#pass').type('iLoveqastudio1'); // нахожу и ввожу верный пароль
        cy.get('#loginButton').click(); // нахожу и нажимаю кнопку войти
        cy.get('#messageHeader').contains('Такого логина или пароля нет'); //заголовок соответствует описанию 
        cy.get('#messageHeader').should('be.visible'); // заголовок виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // есть крестик и он виден пользователю
   })

it('Ввести логин без @ и верный пароль', function () {
        cy.visit('https://login.qa.studio/');  //открываю сайт
        cy.get('#mail').type('germandolnikOv.ru'); //нахожу поле и ввожу верный логин
        cy.get('#pass').type('iLoveqastudio1'); // нахожу и ввожу верный пароль
        cy.get('#loginButton').click(); // нахожу и нажимаю кнопку войти
        cy.get('#messageHeader').contains('Нужно исправить проблему валидации'); //заголовок соответствует описанию 
        cy.get('#messageHeader').should('be.visible'); // заголовок виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // есть крестик и он виден пользователю
   })

   it('Ввести  строчные буквы в логине', function () {
        cy.visit('https://login.qa.studio/');  //открываю сайт
        cy.get('#mail').type('GerMan@Dolnikov.ru'); //нахожу поле и ввожу верный логин
        cy.get('#pass').type('iLoveqastudio1'); // нахожу и ввожу верный пароль
        cy.get('#loginButton').click(); // нахожу и нажимаю кнопку войти
        cy.get('#messageHeader').contains('Авторизация прошла успешно'); //заголовок соответствует описанию 
        cy.get('#messageHeader').should('be.visible'); // заголовок виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // есть крестик и он виден пользователю
   })

})


//найти поле логин и внести верный логин
//найти поле пароль и ввести правильный пароль
//найти кнопку войти и нажать ее
//проверить что авторизация прошла