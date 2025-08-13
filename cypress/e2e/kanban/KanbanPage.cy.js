describe('Teste Cypress Kanban', () => {
  it('Cria lista, cria tarefa, edita e exclui', () => {

    // 1) Visitar
    cy.visit('/')

    // 2) Criar lista
    cy.get('.sc-jqUVSM').click()
    cy.get('input[type="text"]:visible, textarea:visible').first().should('be.visible').and('not.be.disabled').click().type('Lista E2E')
    cy.get('.btn').click()
    cy.contains('Lista E2E').should('be.visible')

    // 3) Adicionar tarefa na lista "E2E"
    cy.get('#Lista\\ E2ECreateTask > .custom-input > p').click()
    cy.get('#Lista\\ E2ECreateTask input[type="text"]:visible').first().type('Minha primeira tarefa')
    cy.get('#Lista\\ E2ECreateTask button[type="submit"]').click()
    cy.contains('Minha primeira tarefa').should('be.visible')

    // 4) Editar tarefa
    cy.contains('Minha primeira tarefa').click()
    cy.get('#Minha\\ primeira\\ tarefaModalTitle > .custom-input > p').should('be.visible').click()
    cy.get('input[type="text"]:visible, textarea:visible, [contenteditable="true"]:visible').first().should('be.visible').and('not.be.disabled').clear().type('Tarefa editada')
    cy.get('.btn').click()
    cy.contains('Tarefa editada').should('be.visible')
    cy.reload()

    // 5) Excluir tarefa
    cy.contains('Tarefa editada').parent().find('button,svg,[role="button"]').last().click({ force: true })
    cy.contains('Tarefa editada').should('not.exist')
  })
})
