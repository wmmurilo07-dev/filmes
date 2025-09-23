import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({
  containerFilmes: {
    width: 160,
    height: 300,
    marginRight: 16,
    padding: 8,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  titulo: {
    color: '#1a1a1a',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 4,
  },
  textNota: {
    fontSize: 12,
    color: '#4f4f4f',
    paddingLeft: 4,
  },
  images: {
    width: '100%',
    height: 220,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  descricao: {
    color: '#6e6e6e',
    fontSize: 12,
    marginTop: 4,
    lineHeight: 18,
  },
  plataforma: {
    color: '#3498db',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 8,
  },
})

export default styles