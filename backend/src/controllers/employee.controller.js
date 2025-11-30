const Employee = require('../models/Employee');

exports.list = async (req, res) => {
    const docs = await Employee.find().lean();
    const out = docs.map(d => ({
        employee_id: String(d._id),
        first_name: d.first_name,
        last_name: d.last_name,
        email: d.email,
        position: d.position,
        salary: d.salary,
        date_of_joining: d.date_of_joining,
        department: d.department,
        profile_image: d.profile_image || null
    }));
    return res.status(200).json(out);
};

exports.create = async (req, res) => {
    const data ={ ...req.body };
    if (req.file){
        data.profile_image = `/uploads/${req.file.filename}`;
    }
    const emp = await Employee.create(data);
    return res.status(201).json({
        message: 'Employee created successfully.',
        employee_id: String(emp._id)
    });
};

exports.getOne = async (req, res) => {
    const emp = await Employee.findById(req.params.eid).lean();
    if (!emp) return res.status(404).json({ status:false, message:'Not found' });
    return res.status(200).json({
        employee_id: String(emp._id),
        first_name: emp.first_name,
        last_name: emp.last_name,
        email: emp.email,
        position: emp.position,
        salary: emp.salary,
        date_of_joining: emp.date_of_joining,
        department: emp.department,
        profile_image: emp.profile_image || null
    });
};

exports.update = async (req, res) => {
    const data = { ...req.body, updated_at: new Date() };
    if (req.file) {
        data.profile_image = `/uploads/${req.file.filename}`;
    }
    const r = await Employee.findByIdAndUpdate(req.params.eid, data, { new: true });
    if (!r) return res.status(404).json({ status:false, message:'Not found' });
    return res.status(200).json({ message: 'Employee details updated successfully.' });
};

exports.remove = async (req, res) => {
    // you don't need const { eid } = req.query; if you use params
    const r = await Employee.findByIdAndDelete(req.params.eid);
    if (!r) return res.status(404).json({ status:false, message:'Not found' });
    return res.status(204).send(); // exact 204, no body
};

exports.search = async (req, res) => {
    try {
        const { department, position } = req.query;

        const filter = {};
        if (department) filter.department = department;
        if (position) filter.position = position;

        const docs = await Employee.find(filter).lean();
        const out = docs.map(d => ({
            employee_id: String(d._id),
            first_name: d.first_name,
            last_name: d.last_name,
            email: d.email,
            position: d.position,
            salary: d.salary,
            date_of_joining: d.date_of_joining,
            department: d.department,
            profile_image: d.profile_image || null
        }));
        return res.status(200).json(out);
    } catch (err) {
        console.error('Search error:', err);
        return res.status(500).json({ status: false, message: 'Search failed' });
    }
};
