describe("Idemvkino", () => {
  let loginData;
  let selectors;

  before(() => {
    cy.fixture("login-data").then((data) => {
      loginData = data;
    });

    cy.fixture("selectors").then((data) => {
      selectors = data;
    });
  });

  it("Should home page displays", () => {
    cy.visit("/");
    cy.get("header").should("be.visible").and("contain", loginData.siteName);
  });

  it("Should successfully enter", () => {
    cy.login(loginData.happyPath.username, loginData.happyPath.password);
    cy.contains(loginData.happyPath.admin).should("be.visible");
  });

  it("Should unsuccessfully enter", () => {
    cy.login(loginData.sadPath.username, loginData.sadPath.password);
    cy.contains(loginData.sadPath.enter).should("be.visible");
  });

  it.only("Should movie booking", () => {
    cy.login(loginData.happyPath.username, loginData.happyPath.password);
    cy.findFilm(selectors.film);
    cy.visit("/");
    cy.get(selectors.day).click();
    cy.getFilm(selectors.film);

    cy.get(selectors.freeSeat).first().click();

    cy.get(".acceptin-button").click();
    cy.contains(selectors.ticketPurchased).should("be.visible");
  });
});
