
import apiClient from "./Service";


export const getUserTickets = async (params = {}) => {
  const response = await apiClient.get("/ticket/AllTicketsMineUser");

  const allTickets = Array.isArray(response.data)
    ? response.data
    : [];

  const query = String(params.query || "").trim().toLowerCase();

  const filteredTickets = query
    ? allTickets.filter((ticket) =>
        String(ticket.problem || "")
          .toLowerCase()
          .includes(query)
      )
    : allTickets;

  const pageNumber = Math.max(1, Number(params.pageNumber) || 1);
  const perPage = Math.max(1, Number(params.perPage) || 10);

  const startIndex = (pageNumber - 1) * perPage;

  return {
    tickets: filteredTickets.slice(
      startIndex,
      startIndex + perPage
    ),
    totalCount: filteredTickets.length,
  };
};


export const createUserTicket = async (data) => {
  const response = await apiClient.post("/ticket/createTicket", {
    problem: data.problem.trim(),
    describe: data.describe.trim(),
    errorId: null,
    ticketTypeId: null,
  });

  return response.data;
};

export const getUserTicketChat = async (ticketId) => {
  const response = await apiClient.get(
    `/ticket/message/chatDetailUser/${encodeURIComponent(ticketId)}`
  );

  return response.data;
};

export const sendUserTicketMessage = async ({ ticketId, text }) => {
  const response = await apiClient.post("/ticket/message/sendUser", {
    ticketId: String(ticketId),
    text: text.trim(),
  });

  return response.data;
};
