// Valores derivados de loja.js (links, endereço formatado). Usado pelos componentes e pelo build.
import { loja } from './loja.js';

const { endereco: e, whatsapp: w } = loja;
const consulta = encodeURIComponent(`${e.rua}, ${e.bairro}, ${e.cidade} - ${e.uf}, ${e.cep}`);

export const enderecoCompleto = `${e.rua} - ${e.bairro}, ${e.cidade} - ${e.uf}, ${e.cep}`;
export const bairroCidade = `${e.bairro}, ${e.cidade} - ${e.uf}`;
export const linkInstagram = `https://www.instagram.com/${loja.instagram}/`;
export const linkRota = `https://www.google.com/maps/dir/?api=1&destination=${consulta}`;
export const linkMapa = `https://www.google.com/maps?q=${consulta}&output=embed`;

export const linkWhatsapp = (mensagem = w.mensagem) =>
  `https://wa.me/${w.numero}?text=${encodeURIComponent(mensagem)}`;
