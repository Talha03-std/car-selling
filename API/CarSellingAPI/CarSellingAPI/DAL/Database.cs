using Microsoft.Data.Sqlite;

namespace CarSellingAPI.DAL
{
    public class Database
    {
        // This looks for a file named car-selling.db inside your 'Data' folder
        public static string ConnectionString = "Data Source=Data/car-selling.db;";

        public static SqliteConnection GetConnection()
        {
            var conn = new SqliteConnection(ConnectionString);
            conn.Open();
            return conn;
        }
    }
}
