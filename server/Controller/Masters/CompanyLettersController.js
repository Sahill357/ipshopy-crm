const pool = require("../../Config/db_pool");
const { globle } = require('../../Config/globle');
const { paggingQuery } = require("../Helper/QueryHelper");
const { ValidateHeader, ValidateAlphabets } = require("../Helper/ValidationHelper");


exports.CreateCompanyLetter = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    try {
        if (!ValidateAlphabets(req.body.company_letter_title)) {
            return res.status(200).json({ success: false, message: 'Required Valid Letter Title', });
        }

        var fields = {
            company_id: company_id,
            company_letter_head_id: req.body.company_letter_head_id,
            company_letter_title: req.body.company_letter_title,
            
            company_letter_content: req.body.company_letter_content,
            created_by: user_id,
            created_date: globle.current_date,
            
        };

        if (req.body.company_letter_id) {
            fields.updated_by = user_id;
            fields.updated_date = globle.current_date;

            var query = `UPDATE companies__letters  SET ? WHERE company_letter_id = ?`;
            var cond = [fields, req.body.company_letter_id];
            await pool.query(query, cond);
            var success_msg = "Letter has been updated";
            return res.status(200).json({ success: true, message: success_msg, });

        } else {

            fields.created_by = user_id;
            fields.created_date = globle.current_date;
            var query = `INSERT INTO companies__letters  SET ?`;
            var cond = [fields];
            var success_msg = "Letter has been created";
            await pool.query(query, cond);
            return res.status(200).json({ success: true, message: success_msg, });
        }
    } catch (err) {
        return res.status(200).json({ 'success': false, error: err });
    }
}

exports.DeleteCompanyLetter = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }

    try {
        if (!req.body.company_letter_id) {
            return res.status(400).json({ 'success': false, message: 'Letter ID is requested !!' });
        }
        if (req.body.company_letter_id) {
            var query = `DELETE FROM companies__letters WHERE company_letter_id = ?`;
            await pool.query(query, [req.body.company_letter_id]);
        }
        return res.status(200).json({ 'success': true, message: 'Letter has been deleted' });
    } catch (err) {
        return res.status(500).json({ 'success': false, error: err });
    }
};

exports.GetCompanyLetters = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    // try {
    var query_count = `SELECT   COUNT(*) AS total_records FROM companies__letters `;

    var query = `SELECT * FROM companies__letters`;
    var condValues = new Array();
    var condCols = new Array();

    condCols.push('activated = ?');
    condValues.push('1');
    // if(req.query.published){
    //     condCols.push('published = ?');
    //     condValues.push(masters__courses.req.query.published);
    // }


    if (req.query.from_date && req.query.to_date) {
        condCols.push(`companies__letters.created_date BETWEEN ? AND ?`);
        condValues.push(req.query.from_date);
        condValues.push(req.query.to_date);
    }

    if (req.query.keyword) {
        condCols.push(`companies__letters.company_letter_title LIKE ?`);
        condValues.push(`%${req.query.keyword}%`);
    }
    if (condCols.length > 0) {
        query += " WHERE " + condCols.join(' AND ');
        query_count += " WHERE " + condCols.join(' AND ');
    }

    query += " LIMIT ?, ?";

    // return res.status(200).json(query_count);
    var response = await paggingQuery(query_count, query, condValues, req.query.limit, req.query.page);
    return res.status(200).json(response);
    // }catch (err) {
    //     return res.json({ success: false, message: `An Error Occurred`, error: err });
    // }
};
exports.GetCompanyLetterInfo = async (req, res) => {
    if (!req.query.company_letter_id) {
        return res.json({ success: false, message: `Letter ID required` });
    }
    var query = `SELECT * FROM companies__letters WHERE company_letter_id = ?`;
    var results = await pool.query(query, [req.query.company_letter_id]);

    return res.status(200).json({ success: true, data: results[0], });
};


exports.GetCompanyLettersList = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    try {
        var results = await pool.query(`SELECT *, CONCAT('${globle.base_server_file_url}company_${company_id}/company_letterheads/', companies__letter_heads.company_letter_head)
        as letterhead_url FROM companies__letters RIGHT JOIN companies__letter_heads ON companies__letter_heads.company_letter_head_id = companies__letters.company_letter_head_id`);
        return res.status(200).json({ success: true, data: results[0], });
    } catch (error) {
        console.log(error);
        return res.json({ success: false, message: `An Error Occurred`,});
    }
};