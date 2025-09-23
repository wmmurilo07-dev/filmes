import { View, Image, Text, TouchableOpacity } from 'react-native';
import styles from "./style";
import { useNavigation } from '@react-navigation/native';


export default function CardFilmes({titulo, imagem}) {
    const navigation = useNavigation();

    return (
        <>
            <TouchableOpacity style={styles.containerFilmes} onPress={()=> navigation.navigate('Detalhes', {titulo, imagem})}>

                <Image style={styles.images} source={{uri:`https://image.tmdb.org/t/p/original${imagem}`}} />
                <Text style={styles.titulo}>{titulo}</Text>
                
                
                
            </TouchableOpacity>

        </>

    )
}

