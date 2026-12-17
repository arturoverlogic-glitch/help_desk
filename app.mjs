import {
    createTicket,
    getTicketById,
    closeTicket,
    getTicketByStatus,
    updateTicketPriority,
    deleteTicket,
} from "./tickets.mjs";

try{
    createTicket(
        "Impressora não funciona",
        "A impressora parou de responder.");
    createTicket(
        "Lixeira automática não funciona",
        "Molharam a placa eletrônica.");
    createTicket(
    "",
    "");
} catch(error){
    console.log(error.message)
}

try{
    console.log(deleteTicket(2))
}catch(error){
    console.log(error.message)
}
