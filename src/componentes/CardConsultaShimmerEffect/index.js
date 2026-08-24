import React from "react";
import { View, Image } from "react-native";
import styles from '../CardConsulta/styles'
import shimmerGif from '../../assets/shimmer.gif'
/*Imports*/

export default function CardConsultaShimmerEffect(){
    return<>
        <View style={styles.container}>
            <View style={styles.pessoaArea}>
                <Image
                    source={shimmerGif}
                    style={[styles.foto, {overlayColor: '#fff'}]}
                />

                <View style={styles.informacoes}>
                    <Image
                        source={shimmerGif}
                        style={{width: 200, height: 25}}
                    />
                </View>

                <View style={styles.consultaArea}>
                    <Image
                        source={shimmerGif}
                        style={{width: 100, height: 10, marginTop: 5}}
                    />
                </View>

                <View style={styles.informacoesAgendamento}>
                    <Image
                        source={shimmerGif}
                        style={{width: 100, height: 15, marginTop: 5}}
                    />
                </View>
            </View>
        </View>
    </>
}
