const pool = require("../../Config/db_pool");
const { globle, database } = require('../../Config/globle');
const { paggingQuery } = require("../Helper/QueryHelper");
const { ValidateHeader, ValidateAlphabets } = require("../Helper/ValidationHelper");


exports.CreateEmployeeDocumentType = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    try {
        if (!ValidateAlphabets(req.body.employee_document_type_title)) {
            return res.status(200).json({ success: false, message: 'Required Valid Employee Document Type Title', });
        }

        var fields = {
            company_id: company_id,
            employee_document_type_title: req.body.employee_document_type_title,
        };

        if (req.body.employee_document_type_id) {
            fields.updated_by = user_id;
            fields.updated_date = globle.current_date;

            var query = `UPDATE companies__employee_document_types  SET ? WHERE employee_document_type_id = ?`;
            var cond = [fields, req.body.employee_document_type_id];
            await pool.query(query, cond);
            var success_msg = "Employee Document Type has been updated";
            return res.status(200).json({ success: true, message: success_msg, });

        } else {

            fields.created_by = user_id;
            fields.created_date = globle.current_date;
            var query = `INSERT INTO companies__employee_document_types  SET ?`;
            var cond = [fields];
            var success_msg = "Employee Document Type has been created";
            await pool.query(query, cond);
            return res.status(200).json({ success: true, message: success_msg, });
        }
    } catch (err) {
        return res.status(200).json({ 'success': false, error: err });
    }
}

exports.DeleteEmployeeDocumentType = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }

    try {
        if (!req.body.employee_document_type_id) {
            return res.status(400).json({ 'success': false, message: 'Employee Document Type ID is requested !!' });
        }
        if (req.body.employee_document_type_id) {
            var query = `DELETE FROM companies__employee_document_types WHERE employee_document_type_id = ?`;
            await pool.query(query, [req.body.employee_document_type_id]);
        }
        return res.status(200).json({ 'success': true, message: 'Employee Document Type has been deleted' });
    } catch (err) {
        return res.status(500).json({ 'success': false, error: err });
    }
};

exports.GetEmployeesDocumentsTypes = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    // try {
    var query_count = `SELECT   COUNT(*) AS total_records FROM companies__employee_document_types `;

    var query = `SELECT * FROM companies__employee_document_types`;
    var condValues = new Array();
    var condCols = new Array();

    // condCols.push('activated = ?');
    // condValues.push('1');
    // if(req.query.published){
    //     condCols.push('published = ?');
    //     condValues.push(masters__courses.req.query.published);
    // }


    if (req.query.from_date && req.query.to_date) {
        condCols.push(`companies__employee_document_types.created_date BETWEEN ? AND ?`);
        condValues.push(req.query.from_date);
        condValues.push(req.query.to_date);
    }

    if (req.query.keyword) {
        condCols.push(`companies__employee_document_types.employee_document_type_title LIKE ?`);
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
exports.GetEmployeeDocumentTypeInfo = async (req, res) => {
    if (!req.query.employee_document_type_id) {
        return res.json({ success: false, message: `Employee Document Type ID required` });
    }
    var query = `SELECT * FROM companies__employee_document_types WHERE employee_document_type_id = ?`;
    var results = await pool.query(query, [req.query.employee_document_type_id]);

    return res.status(200).json({ success: true, data: results[0], });
};


