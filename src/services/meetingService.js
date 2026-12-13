import { Query } from "appwrite";
import { tablesDB } from "./appwrite";

const DATABASE_ID = "nullbyte-meetings-db";
const TABLE_ID = "meetings";

// دریافت تمام جلسات عمومی
export const getPublicMeetings = async () => {
  const response = await tablesDB.listRows({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    queries: [Query.orderAsc("startAt")],
  });

  return response.rows || [];
};