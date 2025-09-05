const pool = require("../../Config/db_pool");
const { globle } = require('../../Config/globle');
const { paggingQuery } = require("../Helper/QueryHelper");
const { ValidateHeader } = require("../Helper/ValidationHelper");

exports.GetEmployeesByDocumentVerification = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    // try {
    var query_count = `SELECT   COUNT(*) AS total_records FROM employees `;

    var query = `SELECT *,
        CASE
            WHEN document_verification_status = 0 THEN 'Upload'
            WHEN document_verification_status = 1 THEN 'Pending'
            WHEN document_verification_status = 2 THEN 'Verified'
            WHEN document_verification_status = 3 THEN 'Issue'
        END AS verification_status_label,
        CASE
            WHEN document_verification_status = 0 THEN 'info'
            WHEN document_verification_status = 1 THEN 'warning'
            WHEN document_verification_status = 2 THEN 'success'
            WHEN document_verification_status = 3 THEN 'danger'
        END AS verification_status_class
        FROM employees`;

    var condValues = new Array();
    var condCols = new Array();

    condCols.push('activated = ? AND document_verification_status != ?');
    condValues.push('1');
    condValues.push('2');
    // if(req.query.published){
    //     condCols.push('published = ?');
    //     condValues.push(masters__courses.req.query.published);
    // }


    if (req.query.from_date && req.query.to_date) {
        condCols.push(`employees.created_date BETWEEN ? AND ?`);
        condValues.push(req.query.from_date);
        condValues.push(req.query.to_date);
    }

    if (req.query.keyword) {
        condCols.push(`employees.employee_name LIKE ?`);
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
exports.GetEmployeesByLetters = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    // try {
    var query_count = `SELECT   COUNT(*) AS total_records FROM employees `;

    var query = `SELECT * FROM employees`;
    var condValues = new Array();
    var condCols = new Array();

    condCols.push('activated = ? AND employee_status != ?');
    condValues.push('1');
    condValues.push('2');
    // if(req.query.published){
    //     condCols.push('published = ?');
    //     condValues.push(masters__courses.req.query.published);
    // }


    if (req.query.from_date && req.query.to_date) {
        condCols.push(`employees.created_date BETWEEN ? AND ?`);
        condValues.push(req.query.from_date);
        condValues.push(req.query.to_date);
    }

    if (req.query.keyword) {
        condCols.push(`employees.employee_name LIKE ?`);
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

exports.GetEmployeesByStatus = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    // try {
    var query_count = `SELECT   COUNT(*) AS total_records FROM employees `;

    var query = `SELECT * FROM employees`;
    var condValues = new Array();
    var condCols = new Array();

    condCols.push('activated = ? AND agency_verification_status != ?');
    condValues.push('1');
    condValues.push('2');
    // if(req.query.published){
    //     condCols.push('published = ?');
    //     condValues.push(masters__courses.req.query.published);
    // }


    if (req.query.from_date && req.query.to_date) {
        condCols.push(`employees.created_date BETWEEN ? AND ?`);
        condValues.push(req.query.from_date);
        condValues.push(req.query.to_date);
    }

    if (req.query.keyword) {
        condCols.push(`employees.employee_name LIKE ?`);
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
exports.GetEmployeesByBackgroundVerification = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    // try {
    var query_count = `SELECT   COUNT(*) AS total_records FROM employees RIGHT JOIN companies__verification_agencies ON companies__verification_agencies.verification_agency_id = employees.verification_agency_id `;
    var query = `SELECT *, 
    CASE
        WHEN agency_verification_status = 0 THEN 'Unassign'
        WHEN agency_verification_status = 1 THEN 'Pending'
        WHEN agency_verification_status = 2 THEN 'Verified'
        WHEN agency_verification_status = 3 THEN 'Issue'
    END AS agency_verification_status_label,
    CASE
        WHEN agency_verification_status = 0 THEN 'info'
        WHEN agency_verification_status = 1 THEN 'warning'
        WHEN agency_verification_status = 2 THEN 'success'
        WHEN agency_verification_status = 3 THEN 'danger'
    END AS agency_verification_status_class
FROM employees
RIGHT JOIN companies__verification_agencies ON companies__verification_agencies.verification_agency_id = employees.verification_agency_id `;
    var condValues = new Array();
    var condCols = new Array();

    // condCols.push('activated = ? AND employee_status = ?');
    if (req.query.agency_verification_status) {
        condCols.push('agency_verification_status != ? AND agency_verification_status = ?');
        condValues.push('2');
        condValues.push(req.query.agency_verification_status);
    }else{
        condCols.push('agency_verification_status != ?');
        condValues.push('2');
        }
    // condValues.push('1');

    // if(req.query.published){
    //     condCols.push('published = ?');
    //     condValues.push(masters__courses.req.query.published);
    // }
    


    if (req.query.from_date && req.query.to_date) {
        condCols.push(`employees.created_date BETWEEN ? AND ?`);
        condValues.push(req.query.from_date);
        condValues.push(req.query.to_date);
    }

    if (req.query.keyword) {
        condCols.push(`employees.employee_name LIKE ?`);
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
exports.GetEmployeesByBackgroundVerified = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    // try {
    var query_count = `SELECT   COUNT(*) AS total_records FROM employees RIGHT JOIN companies__verification_agencies ON companies__verification_agencies.verification_agency_id = employees.verification_agency_id `;
    var query = `SELECT *, 
    CASE
        WHEN agency_verification_status = 0 THEN 'Unassign'
        WHEN agency_verification_status = 1 THEN 'Pending'
        WHEN agency_verification_status = 2 THEN 'Verified'
        WHEN agency_verification_status = 3 THEN 'Issue'
    END AS agency_verification_status_label,
    CASE
        WHEN agency_verification_status = 0 THEN 'info'
        WHEN agency_verification_status = 1 THEN 'warning'
        WHEN agency_verification_status = 2 THEN 'success'
        WHEN agency_verification_status = 3 THEN 'danger'
    END AS agency_verification_status_class
FROM employees
RIGHT JOIN companies__verification_agencies ON companies__verification_agencies.verification_agency_id = employees.verification_agency_id `;
    var condValues = new Array();
    var condCols = new Array();

    // condCols.push('activated = ? AND employee_status = ?');
    condCols.push('agency_verification_status = ?');
    condValues.push('2');
    
    


    if (req.query.from_date && req.query.to_date) {
        condCols.push(`employees.created_date BETWEEN ? AND ?`);
        condValues.push(req.query.from_date);
        condValues.push(req.query.to_date);
    }

    if (req.query.keyword) {
        condCols.push(`employees.employee_name LIKE ?`);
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