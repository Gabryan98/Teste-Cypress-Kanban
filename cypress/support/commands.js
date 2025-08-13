Cypress.Commands.add('getVisibleInput', () => {
  return cy.get('input, textarea').filter(':visible').first()
})

Cypress.Commands.add('confirmIfPromptAppears', () => {
  cy.on('window:confirm', () => true)
})
