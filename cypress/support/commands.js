// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
Cypress.Commands.add("login", (login, password) => {
  cy.visit("/admin");
  cy.get('[name="email"]').type(login);
  cy.get('[name="password"]').type(password);

  cy.get(".login__button").click();
});

Cypress.Commands.add("findFilm", (film) => {
  cy.get(".conf-step__seances-movie")
    .contains(film)
    .closest(".conf-step__seances-hall")
    .as("film");

  cy.get("@film")
    .find(".conf-step__seances-title")
    .should("be.visible")
    .invoke("text")
    .then((text) => text.trim())
    .as("cinemaHall");

  cy.get("@film")
    .find(".conf-step__seances-movie-start")
    .should("be.visible")
    .invoke("text")
    .then((text) => text.trim())
    .as("cinemaTime");
});

Cypress.Commands.add("getFilm", (film) => {
  cy.get("@cinemaHall").then((cinemaHall) => {
    cy.get("@cinemaTime").then((cinemaTime) => {
      cy.get(".movie__title")
        .contains(film)
        .closest(".movie")
        .contains(cinemaHall)
        .closest(".movie-seances__hall")
        .contains(cinemaTime)
        .click();
    });
  });
});
