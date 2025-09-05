const pool = require("../../Config/db_pool");
const { globle } = require('../../Config/globle');
const { paggingQuery } = require("../Helper/QueryHelper");
const { ValidateHeader, ValidateAlphabets, ValidateNumber,ValidateDescription } = require("../Helper/ValidationHelper");


exports.CreateSalaryHead = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    try {
        if (!ValidateAlphabets(req.body.company_salary_head)) {
            return res.status(200).json({ success: false, message: 'Required Valid Salary Head', });
        }

        if (!ValidateDescription(req.body.company_salary_head_description)) {
            return res.status(200).json({ success: false, message: 'Required Valid Salary Description', });
        }
        if (!ValidateNumber(req.body.company_default_value)) {
            return res.status(200).json({ success: false, message: 'Required Valid Salary Value', });
        }

        var fields = {
            company_id: company_id,
            company_salary_head: req.body.company_salary_head,
            company_salary_head_description: req.body.company_salary_head_description,
            company_default_value: req.body.company_default_value,
        };

        if (req.body.company_salary_head_id) {
            fields.updated_by = user_id;
            fields.updated_date = globle.current_date;

            var query = `UPDATE companies__salary_heads  SET ? WHERE company_salary_head_id = ?`;
            var cond = [fields, req.body.company_salary_head_id];
            await pool.query(query, cond);
            var success_msg = "Salary has been updated";
            return res.status(200).json({ success: true, message: success_msg, });

        } else {

            fields.created_by = user_id;
            fields.created_date = globle.current_date;
            var query = `INSERT INTO companies__salary_heads  SET ?`;
            var cond = [fields];
            var success_msg = "Salary has been created";
            await pool.query(query, cond);
            return res.status(200).json({ success: true, message: success_msg, });
        }
    } catch (err) {
        return res.status(200).json({ 'success': false, error: err });
    }
}

exports.DeleteSalaryHead = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }

    try {
        if (!req.body.company_salary_head_id) {
            return res.status(400).json({ 'success': false, message: 'Salary is requested !!' });
        }
        if (req.body.company_salary_head_id) {
            var query = `DELETE FROM companies__salary_heads WHERE company_salary_head_id = ?`;
            await pool.query(query, [req.body.company_salary_head_id]);
        }
        return res.status(200).json({ 'success': true, message: 'Salary has been deleted' });
    } catch (err) {
        return res.status(500).json({ 'success': false, error: err });
    }
};

exports.GetSalaryHeads = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    // try {
    var query_count = `SELECT   COUNT(*) AS total_records FROM companies__salary_heads `;

    var query = `SELECT * FROM companies__salary_heads`;
    var condValues = new Array();
    var condCols = new Array();

    condCols.push('activated = ?');
    condValues.push('1');
    // if(req.query.published){
    //     condCols.push('published = ?');
    //     condValues.push(masters__courses.req.query.published);
    // }


    if (req.query.from_date && req.query.to_date) {
        condCols.push(`companies__salary_heads.created_date BETWEEN ? AND ?`);
        condValues.push(req.query.from_date);
        condValues.push(req.query.to_date);
    }

    if (req.query.keyword) {
        condCols.push(`companies__salary_heads.company_salary_head LIKE ?`);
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
exports.GetSalaryHeadInfo = async (req, res) => {
    if (!req.query.company_salary_head_id) {
        return res.json({ success: false, message: `Salary ID required` });
    }
    var query = `SELECT * FROM companies__salary_heads WHERE company_salary_head_id = ?`;
    var results = await pool.query(query, [req.query.company_salary_head_id]);

    return res.status(200).json({ success: true, data: results[0], });
};

exports.GetSalaryHeadList = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }

    var results = await pool.query("SELECT * FROM companies__salary_heads");
    return res.status(200).json({ success: true, data: results[0], });
};
