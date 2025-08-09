describe('Проверка авторизации', function () {

   it('Верный пароль и верный логин', function () {
        cy.visit('https://pokemonbattle.ru/');  //открываю сайт
        cy.get('#k_email').type('USER_LOGIN'); //нахожу поле и ввожу верный логин
        cy.get('#k_password').type('USER_PASSWORD'); // нахожу и ввожу верный пароль
        cy.get('.MuiButton-root').click(); // нахожу и нажимаю кнопку войти
        cy.get('.header_card_trainer').click(); // нахожу и нажимаю кнопку профиль тренера
        cy.get('.k_mobile > :nth-child(5) > #dropdown > img').click(); // нахожу и нажимаю кнопку смена аватара
        cy.get('.available > button').first().click(); // нахожу и нажимаю кнопку купить
        cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').type('4620869113632996'); // находим поле ввода карты и ввожу карту
        cy.get(':nth-child(1) > .style_1_base_input').type('1226'); // находим поле срок и ввожу срок действия
        cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').type('125'); // находим поле cvv и ввожу его
        cy.get('.payment_form_card_form_input_last > .style_1_base_input').type('NAME'); //нахожу поле имя и ввожу валидное имя
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click(); // нахожу и нажимаю кнопку оплатиь
        cy.get('.style_1_base_input').type('56456'); // находим поле код из пуша или СМС и вводим валидный код
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click(); // нахожу и нажимаю кнопку оплатиь
        cy.get('.payment_status_top_title').contains('Покупка прошла успешно'); //заголовок соответствует описанию
        cy.get('.payment_status_top_title').should('be.visible'); // заголовок виден пользователю


   })


})