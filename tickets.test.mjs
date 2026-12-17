import test from "node:test";
import assert from "node:assert/strict";

import {
    closeTicket,
    createTicket,
    deleteTicket,
    getTicketById,
    updateTicketPriority
} from "./tickets.mjs";

test("não deve criar chamado com título vazio", () => {
    assert.throws(
        () => createTicket("", "Descrição válida"),
        { message: "Campo vazio, preencha-o." }
    );
});
test("não deve criar chamado com descrição vazia", ()=> {
    assert.throws(
        () => createTicket("Título válido",""),
        { message: "Campo vazio, preencha-o." }
    );
});
test("não deve criar campos apenas com espaços", ()=>{
    assert.throws(
        ()=> createTicket("  ","  "),
        { message: "Campo vazio, preencha-o." }
    );
});
test("deve criar um chamado com propriedades válidas",()=>{
    const ticket = createTicket(
        "Impressora não funciona.",
        "A impressora parou de responder."
    )
    assert.equal(ticket.status, "open");
    assert.equal(ticket.title, "Impressora não funciona.");
    assert.equal(ticket.description, "A impressora parou de responder.");
    assert.equal(ticket.priority, "normal");
    assert.ok(ticket.id>0);
});
test("deve atualizar a prioridade do chamado", ()=>{
    const ticket = createTicket(
        "Impressora não funciona.",
        "A impressora parou de responder.")
    updateTicketPriority(ticket.id,"high")
    assert.equal(ticket.priority, "high")
});
test("não deve aceitar prioridade inválida",()=>{
    const ticket=createTicket("Computador desligado","Não liga.")

    assert.throws(
        ()=> updateTicketPriority(ticket.id,"urgent"),
        {message:"Prioridade inválida."}
    );
});
test("não deve atualizar um chamado inexistente",()=>{
    assert.throws(
        ()=>updateTicketPriority(999, "high"),
        {message: "Chamado não encontrado."}
    );
});
test("deve fechar o chamado mudando o status", ()=>{
    const ticket=createTicket("Computador desligado","Não liga.")
    closeTicket(ticket.id)
    assert.equal(ticket.status, "closed");
});
test("não deve fechar um chamado inexistente",()=>{
    assert.throws(
        ()=> closeTicket(999),
        {message:"Chamado não encontrado."}
    );
});
test("deve retornar o chamado excluído", () => {
    const ticket=createTicket("Computador desligado","Não liga")
    const deleted = deleteTicket(ticket.id)
    assert.strictEqual(deleted,ticket);
    assert.equal(getTicketById(ticket.id),undefined);
});
test("não deve excluir um chamado inexistente",()=>{
    assert.throws(
        ()=> deleteTicket(999),
        {message:"Chamado não encontrado, ID incorreto."}
    );
});