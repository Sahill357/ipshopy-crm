const db = require("../../Config/db");
const fs = require("fs");

const multer = require('multer');
const path = require('path');
const nodemailer = require("nodemailer");

exports.Transporter =() => {
  let transporter = nodemailer.createTransport({
      service: "Gmail",
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
          user: "dualsysrnd@gmail.com",
          pass: "tpefiodtzfweyrwf"
      }
  });
  return transporter;
}


exports.FormFileData = (storage_path, field_name, file_name) =>{
  
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
      const targetDirectory = path.join(__dirname, '..','..', '..', 'storage', storage_path);
      
      cb(null, targetDirectory);
    },
    filename: (req, file, cb) => {
      
      cb(null, file_name+"."+file.originalname.toString().split('.').pop());
    },
});
const targetDirectory = path.join(__dirname, '..','..', '..', 'storage', storage_path);
console.log(targetDirectory, file_name, field_name);
const upload = multer({ storage: storage }).single(field_name);
return {success: true, upload: upload, message: 'Uploaded successfully'};
} 


//////////////////////////////// ???? ////////////////////////////////////
exports.sanitizestr = (str) => {
  return str.replace(/([^a-z0-9áéíóúñü_-\s\.,]|[\t\n\f\r\v\0])/gim, "").trim();
};
sanitizestr = (str) => {
  return str.replace(/([^a-z0-9áéíóúñü_-\s\.,]|[\t\n\f\r\v\0])/gim, "").trim();
};

exports.executeQuery = (query, cond) => {
  return new Promise((resolve, reject) => {
    db.query(query, cond, (err, result) => {
      if (err) {
        reject(err);
      } else {
        resolve(result);
      }
    });
  });
};
exports.savefile = (file, folder, old_file) => {
  return new Promise((s, j) => {
    console.log(file);
    if (old_file) {
      fs.unlink(`./public/${folder}/${old_file}`, function (err) {
        console.log("File deleted successfully to " + old_file);
      });
    }
    let name =
      Math.floor(Math.random() * 50) +
      10 +
      "_" +
      Date.now() +
      sanitizestr(file.originalFilename);

    let newpath = `./public/${folder}/${name}`;
    fs.rename(file.filepath, newpath, function (err) {
      s(name);
    });
  });
};

exports.savemultifile = (file, folder) => {
  return new Promise((s, j) => {
    for (let i = 0; i < file.length; i++) {
      const e = file[i];
      console.log(e.originalFilename);
      let name =
        Math.floor(Math.random() * 50) +
        10 +
        "_" +
        Date.now() +
        sanitizestr(e.originalFilename);
      let newpath = `./public/${folder}/${name}`;
      fs.rename(file.path, newpath, function (err) {
        s(name);
      });
    }
  });
};

exports.savebaseimg = (base64, folder, extension = ".png") => {
  return new Promise((s, j) => {
    // const matches = base64.match(/^data:(.+);base64,(.+)$/);
    // const mimeType = matches[1];
    // const base64Data = matches[2]; n
    const decodedImage = Buffer.from(base64, "base64");

    let name = Math.floor(Math.random() * 50) + 10 + "_" + Date.now() +"."+ extension;
    // console.log(name);
    let newpath = `./public/${folder}/${name}`;
    fs.writeFile(newpath, decodedImage, function (err) {
      console.log(name);
      console.log(folder);
      s(name);
    });
  });
};

exports.isdatepassed = (date) => {
  const currentDate = new Date(); // Get the current date
  const dateToCheck = new Date(date); // Convert the input date string to a Date object

  return dateToCheck < currentDate; // Compare the dates and return true if the input date has passed
};

exports.isnextmonth = (date) => {
  const currentDate = new Date(); // Get the current date
  const nextMonth = new Date();
  nextMonth.setMonth(nextMonth.getMonth() + 1); // Set the month to the next month

  const dateToCheck = new Date(date); // Convert the input date string to a Date object

  // Compare the month and year of the input date with the next month
  return (
    dateToCheck.getMonth() === nextMonth.getMonth() &&
    dateToCheck.getFullYear() === nextMonth.getFullYear()
  );
};

exports.iscurrentmonth = (date) => {
  const dateToCheck = new Date(date);
  const currentDate = new Date(); // Get the current date
  const currentMonth = currentDate.getMonth() + 1; // Get the current month (adding 1 to make it 1-based)
  const currentYear = currentDate.getFullYear(); // Get the current year

  // Perform your condition check here
  return (
    currentMonth === dateToCheck.getMonth() &&
    currentYear === dateToCheck.getFullYear()
  );
};

exports.checkdate = (dateString) => {
  var regex = /^\d{2}-\d{2}-\d{4}$/;
  var date = regex.test(dateString);
  var dateformatted;

  if (date) {
    var parts = dateString.split("-");
    var formattedDate = parts[2] + "-" + parts[1] + "-" + parts[0];
    dateformatted = formattedDate;
  } else {
    dateformatted = dateString;
  }
  return dateformatted;
};

exports.Pagination = (query, table_id, cond, limit, page) => {
  var limit = Number(limit);
  var page = Number(page);
  var total_pages = 0;
  var total_records = 0;
  var start = (page - 1) * limit;

  query += `ORDER BY ${table_id} DESC`;

  console.log("data");
  try {
    db.query(query, cond, (err, data) => {
      if (err) {
        return ({
          success: false,
          err: err,
          message: "Oops Something went wrong",
        });
      } else {
        if (!limit || !page) {
          if (data.length) {
            return { success: true, data: data };
          } else {
            return { success: false, message: "Data Not Found" };
          }
        }
        total_records = data.length;
        total_pages = Math.ceil(total_records / limit);
        var next = page >= total_pages ? false : true;
        var prev = page <= 1 ? false : true;
        cond.push(start, limit);
        db.query(query + " LIMIT ?, ?", cond, (err1, paginated) => {
          if (err1) {
            return {
              success: false,
              err: err,
              message: "Oops Something went wrong2",
            };
          } else {
            if (data.length) {
              return {
                success: true,
                total_records: total_records,
                total_pages: total_pages,
                page: page,
                next: next,
                prev: prev,
                data: paginated,
              };
            } else {
              return { success: false, message: "Data Not Found" };
            }
          }
        });
      }
    });
  } catch (error) {
    return ({
      success: false,
      message: `An Error Occured`,
      error: error,
    });
  }

}
