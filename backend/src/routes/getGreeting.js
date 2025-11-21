const GREETING = 'Todo App - Joram Edition!';

module.exports = async (req, res) => {
    res.send({
        greeting: GREETING,
    });
};
