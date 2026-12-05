const db = require('../config/db.config');
const Customer = db.customers;

exports.create = (req, res) => {
    Customer.create({
        firstname: req.body.firstname,
        lastname: req.body.lastname,
        age: req.body.age
    }).then(customer => {
        res.send(customer);
    });
};

// ✅ Fix 1: supprimé les () après findAll
exports.findAll = (req, res) => {
    Customer.findAll().then(customers => {
        res.send(customers);
    });
};

// ✅ Fix 2: supprimé les () après findById + remplacé Customer.findById() par findOne({where})
exports.findById = (req, res) => {
    Customer.findOne({ where: { id: req.params.customerId } }).then(customer => {
        res.send(customer);
    });
};

// ✅ Fix 3: remplacé ),then par ).then
exports.update = (req, res) => {
    const id = req.params.customerId;
    Customer.update(
        { firstname: req.body.firstname, lastname: req.body.lastname, age: req.body.age },
        { where: { id: id } }
    ).then(() => {
        res.status(200).send("updated successfully a customer with id:" + id);
    });
};

exports.delete = (req, res) => {
    const id = req.params.customerId;
    Customer.destroy({
        where: { id: id }
    }).then(() => {
        res.status(200).send('deleted successfully a customer with id=' + id);
    });
};