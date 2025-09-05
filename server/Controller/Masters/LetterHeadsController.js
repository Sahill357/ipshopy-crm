const pool = require("../../Config/db_pool");
const { FormFileData } = require("../Helper/Utils");
const { globle } = require('../../Config/globle');
const { paggingQuery } = require("../Helper/QueryHelper");
const { ValidateHeader, ValidateAlphabets } = require("../Helper/ValidationHelper");

exports.CreateLetterHead = async (req, res) => {
    var todayDate = new Date().toISOString().slice(0, 10);
    var randomNumber = Math.floor(Math.random() * 1000);
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;

    if (header.status === false) {
        return res.status(200).json({ success: false, message: header.message });
    }
    if (!ValidateAlphabets(req.body.company_letter_head_name)) {
        return res.status(200).json({ success: false, message: 'Required Valid Letter Name', });
    }
    const { success, upload, message } = await FormFileData(`company_${company_id}/company_letterheads`, 'letterhead', `letterhead_${todayDate}_${randomNumber} `);

    upload(req, res, async (err) => {
        var fields = {
            company_id: company_id,
            company_letter_head_name: req.body.company_letter_head_name,
            company_letter_head: req.file.filename,
            markings: req.body.markings,
            created_date: todayDate,
            created_by: user_id,
        };
        var query = "INSERT INTO companies__letter_heads  SET ?";
        var cond = [fields];
        var success_msg = "Letterhead has been uploaded";
        await pool.query(query, cond);
        return res.status(200).json({ success: true, message: success_msg });
    });
}

exports.DeleteLetterHead = async (req, res) => {
    try {
        if (req.body.company_letter_head_id) {
            var query = `DELETE FROM companies__letter_heads WHERE company_letter_head_id = ?`;
            await pool.query(query, [req.body.company_letter_head_id]);
        }
        return res.status(200).json({ 'success': true, message: 'Letter head has been deleted' });
    } catch (err) {
        return res.status(200).json({ 'success': false, error: err });
    }

};

exports.GetLetterHeadInfo = async (req, res) => {
    if (!req.query.company_letter_head_id) {
        return res.json({ success: false, message: `Letter head ID required` });
    }
    var query = `SELECT * FROM companies__letter_heads WHERE company_letter_head_id = ?`;
    var results = await pool.query(query, [req.query.company_letter_head_id]);

    return res.status(200).json({ success: true, data: results[0], });
};

exports.GetLetterHeads = async (req, res) => {
    var header = ValidateHeader(req.headers);
    var company_id = header.company_id;
    var user_id = header.user_id;
    try {
        var query = `SELECT company_letter_head_id, CONCAT('${globle.base_server_file_url}company_${company_id}/company_letterheads/', company_letter_head)
                     as letterhead_url, markings ,company_letter_head_name FROM companies__letter_heads`;
        var response = await pool.query(query);
        return res.status(200).json({ success: true, data: response[0] });
    } catch (err) {
        console.log(err);
        return res.json({ success: false, message: 'Something went wrong, try again' });
    }
};