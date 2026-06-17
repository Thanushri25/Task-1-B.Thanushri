const db = require("./database");

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 5000;

// GET MENU
app.get("/menu", (req, res) => {

    const coffees = [
        {
            id: 1,
            name: "Cappuccino"
        },
        {
            id: 2,
            name: "Latte"
        },
        {
            id: 3,
            name: "Espresso"
        }
    ];

    res.status(200).json(coffees);

});

// CREATE CONTACT
app.post("/contact", (req, res) => {

    const { name, email, message } = req.body;

    if (!name || !email || !message) {

        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });

    }

    const sql =
        `INSERT INTO contacts (name, email, message)
         VALUES (?, ?, ?)`;

    db.run(sql, [name, email, message], function (err) {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Database Error"
            });

        }

        res.status(201).json({
            success: true,
            message: "Contact saved successfully",
            id: this.lastID
        });

    });

});

// READ ALL CONTACTS
app.get("/contacts", (req, res) => {

    db.all(
        "SELECT * FROM contacts",
        [],
        (err, rows) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });

            }

            res.status(200).json(rows);

        }
    );

});

// UPDATE CONTACT
app.put("/contacts/:id", (req, res) => {

    const { name, email, message } = req.body;

    db.run(
        `UPDATE contacts
         SET name = ?, email = ?, message = ?
         WHERE id = ?`,
        [name, email, message, req.params.id],

        function (err) {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });

            }

            res.status(200).json({
                success: true,
                message: "Contact updated successfully"
            });

        }
    );

});

// DELETE CONTACT
app.delete("/contacts/:id", (req, res) => {

    db.run(
        `DELETE FROM contacts WHERE id = ?`,
        [req.params.id],

        function (err) {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });

            }

            res.status(200).json({
                success: true,
                message: "Contact deleted successfully"
            });

        }
    );

});

// 404 ROUTE
app.use((req, res) => {

    res.status(404).json({
        success: false,
        message: "Route not found"
    });

});

// ERROR HANDLER
app.use((err, req, res, next) => {

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });

});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});