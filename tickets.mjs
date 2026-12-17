const tickets = [];
let nextTicketId = 1;

function createTicket(title, description) {
    if (title.trim() === "" || description.trim() === ""){
        throw new Error("Campo vazio, preencha-o.")
    }
    const ticket = {
        id: nextTicketId,
        title: title,
        description: description,
        status: "open",
        priority: "normal",
        createdAt: new Date().toISOString()
    };
    tickets.push(ticket);
    nextTicketId++;
    return ticket;
}
function getTicketById(id){
    return tickets.find(ticket => ticket.id === id)
}
function closeTicket(id){
    const ticket = getTicketById(id)
    if (ticket === undefined){
        throw new Error("Chamado não encontrado.")
    }
    ticket.status = "closed"
    return ticket
}
function getTicketByStatus(status){
    return tickets.filter(ticket => ticket.status === status)
}
function updateTicketPriority(id, priority){
    const ticket = getTicketById(id)
    const priorities = ["low","normal","high"];
    if (ticket === undefined){
        throw new Error("Chamado não encontrado.")
    }
    if (priorities.includes(priority)){
        ticket.priority = priority;
    } else{
        throw new Error("Prioridade inválida.")
    }
    return ticket
}
function deleteTicket(id){
    const index = tickets.findIndex(ticket=> ticket.id === id)
    if (index === -1){
        throw new Error("Chamado não encontrado, ID incorreto.")
    }
    return tickets.splice(index, 1)[0];
}

export{
    createTicket,
    getTicketById,
    closeTicket,
    getTicketByStatus,
    updateTicketPriority,
    deleteTicket
};