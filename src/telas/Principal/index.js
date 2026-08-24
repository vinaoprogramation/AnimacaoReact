import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { InformacoesUsuario } from "../../componentes/InformacoesUsuario";
import { CardConsulta } from "../../componentes/CardConsulta";
import { TelaDeFundo } from "../../componentes/TelaDeFundo";
import soniaFoto from "../../assets/sonia.png";
import styles from "./styles";
import pacientes from './pacientes'

import CardConsultaShimmerEffect from '../../componentes/CardConsultaShimmerEffect'

export default function Principal({ navigation }) {
  const [carregou, setCarregou] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      setCarregou(true);
    }, 3000)
  }, [])

  return (
    <TelaDeFundo>
      <View style={styles.container}>
        <InformacoesUsuario
          nome="Olá Coordenação"
          detalhes="Mais 4 atendimentos hoje"
          foto={soniaFoto}
        />

        <Text style={styles.texto}>Hoje</Text>



        {
          carregou ?
          (<FlatList
            data={pacientes}
            keyExtractor={item => String(item.id)}
            renderItem={({ item }) =>
              <TouchableOpacity onPress={() => navigation.navigate("Detalhes", item)}>
                <CardConsulta {...item} />
              </TouchableOpacity>
            }
            showsVerticalScrollIndicator={false}
          />)
          :
          <>
            <CardConsultaShimmerEffect/>
            <CardConsultaShimmerEffect/>
            <CardConsultaShimmerEffect/>
          </>
        }
      </View>
    </TelaDeFundo>
  );
}
