using Microsoft.EntityFrameworkCore.Migrations;
using MySql.EntityFrameworkCore.Metadata;

#nullable disable

namespace ProjetPizzaiolo.Migrations.UserDb;

/// <inheritdoc />
public partial class InitialUserCreate : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AlterDatabase()
            .Annotation("MySQL:Charset", "utf8mb4");

        migrationBuilder.CreateTable(
            name: "Users",
            columns: table => new
            {
                Id = table.Column<int>(type: "int", nullable: false)
                    .Annotation("MySQL:ValueGenerationStrategy", MySQLValueGenerationStrategy.IdentityColumn),
                LastName = table.Column<string>(type: "varchar(100)", maxLength: 100, nullable: false),
                FirstName = table.Column<string>(type: "varchar(100)", maxLength: 100, nullable: false),
                UserName = table.Column<string>(type: "varchar(100)", maxLength: 100, nullable: false),
                Email = table.Column<string>(type: "varchar(100)", maxLength: 100, nullable: false),
                PasswordHash = table.Column<string>(type: "varchar(100)", maxLength: 100, nullable: false),
                BirthDate = table.Column<DateTime>(type: "datetime(6)", nullable: false),
                Gender = table.Column<int>(type: "int", nullable: false),
                PhoneNumber = table.Column<string>(type: "varchar(20)", maxLength: 20, nullable: false),
                PostalCode = table.Column<string>(type: "varchar(20)", maxLength: 20, nullable: false),
                CreatedAt = table.Column<DateTime>(type: "datetime(6)", nullable: false),
                UpdatedAt = table.Column<DateTime>(type: "datetime(6)", nullable: true),
                Role = table.Column<string>(type: "longtext", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Users", x => x.Id);
            })
            .Annotation("MySQL:Charset", "utf8mb4");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "Users");
    }
}
