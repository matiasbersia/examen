const bdd = require('../config/bdd');

const pedidos = {
    getAll: (callback) => {
        bdd.query('SELECT * FROM pedido', callback);
    },
    getId: (id, callback) => {
            bdd.query('SELECT * FROM pedido WHERE id = ?', [id], callback);
    },
    getBuscar: (usuario,total, callback) => {
    let consulta = 'SELECT * FROM pedido WHERE 1=1'
    let datos=[]
    if(usuario){
        consulta = consulta+'AND usuario = ?'
        datos.push(usuario)
    }
        if(total){
        let operador = '=';
        let valor = total;

        if(total.startsWith('>') || total.startsWith('<') || total.startsWith('=')){
            operador = total[0];
            valor = total.slice(1).trim();
        }

        consulta += `AND total ${operador} ? `;
        datos.push(valor);
    }
    bdd.query(consulta, datos, callback);
    },

    Delete: (id, callback) => {
            bdd.query('DELETE FROM pedido WHERE id = ?', [id], callback);
    }
};

module.exports = pedidos;