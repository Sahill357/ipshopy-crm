const pool = require("../../Config/db_pool");
const { globle} = require('../../Config/globle');
const { paggingQuery } = require("../Helper/QueryHelper");
const { ValidateHeader, ValidateAlphabets ,ValidateDescription} = require("../Helper/ValidationHelper");


exports.CreateLocation = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    try {
        if (!ValidateAlphabets(req.body.location_title)) {
            return res.status(200).json({ success: false, message: 'Required Valid Location Title', });
        }

        if (!ValidateDescription(req.body.location_description)) {
            return res.status(200).json({ success: false, message: 'Required Valid Location Description', });
        }

        var fields = {
            company_id: company_id,
            location_title: req.body.location_title,
            location_description: req.body.location_description,
        };

        if (req.body.location_id) {
            fields.updated_by = user_id;
            fields.updated_date = globle.current_date;

            var query = `UPDATE companies__locations  SET ? WHERE location_id = ?`;
            var cond = [fields, req.body.location_id];
            await pool.query(query, cond);
            var success_msg = "Location has been updated";
            return res.status(200).json({ success: true, message: success_msg, });

        } else {

            fields.created_by = user_id;
            fields.created_date = globle.current_date;
            var query = `INSERT INTO companies__locations  SET ?`;
            var cond = [fields];
            var success_msg = "Location has been created";
            await pool.query(query, cond);
            return res.status(200).json({ success: true, message: success_msg, });
        }
    } catch (err) {
        return res.status(200).json({ 'success': false, error: err });
    }
}

exports.DeleteLocation = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }

    try {
        if (!req.body.location_id) {
            return res.status(400).json({ 'success': false, message: 'Location is requested !!' });
        }
        if (req.body.location_id) {
            var query = `DELETE FROM companies__locations WHERE location_id = ?`;
            await pool.query(query, [req.body.location_id]);
        }
        return res.status(200).json({ 'success': true, message: 'Location has been deleted' });
    } catch (err) {
        return res.status(500).json({ 'success': false, error: err });
    }
};

exports.GetLocations = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    // try {
    var query_count = `SELECT   COUNT(*) AS total_records FROM companies__locations `;

    var query = `SELECT * FROM companies__locations`;
    var condValues = new Array();
    var condCols = new Array();

    condCols.push('activated = ?');
    condValues.push('1');
    // if(req.query.published){
    //     condCols.push('published = ?');
    //     condValues.push(masters__courses.req.query.published);
    // }


    if (req.query.from_date && req.query.to_date) {
        condCols.push(`companies__locations.created_date BETWEEN ? AND ?`);
        condValues.push(req.query.from_date);
        condValues.push(req.query.to_date);
    }

    if (req.query.keyword) {
        condCols.push(`companies__locations.location_title LIKE ?`);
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
exports.GetLocationInfo = async (req, res) => {
    if (!req.query.location_id) {
        return res.json({ success: false, message: `Location ID required` });
    }
    var query = `SELECT * FROM companies__locations WHERE location_id = ?`;
    var results = await pool.query(query, [req.query.location_id]);

    return res.status(200).json({ success: true, data: results[0], });
};