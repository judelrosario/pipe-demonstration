import { Component, signal } from '@angular/core';
import { CardComponent } from '../../components/card/card';
import {
  AsyncPipe,
  I18nPluralPipe,
  I18nSelectPipe,
  JsonPipe,
  KeyValuePipe,
  SlicePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';
import { interval, map, tap } from 'rxjs';

const client1 = {
  name: 'Julio',
  gender: 'male',
  age: 34,
  address: 'Calle 123, Ciudad',
};

const client2 = {
  name: 'María',
  gender: 'female',
  age: 28,
  address: 'Avenida 456, Ciudad',
};

@Component({
  selector: 'app-uncommon-page',
  imports: [
    CardComponent,
    I18nSelectPipe,
    I18nPluralPipe,
    SlicePipe,
    JsonPipe,
    UpperCasePipe,
    KeyValuePipe,
    TitleCasePipe,
    AsyncPipe,
  ],
  templateUrl: './uncommon-page.html',
})
export default class UncommonPage {
  // i18nSelect
  client = signal(client1);

  invitationMap = {
    male: 'invitarlo',
    female: 'invitarla',
  };

  changeClient() {
    if (this.client() === client1) {
      this.client.set(client2);
      return;
    }

    this.client.set(client1);
  }

  // i18nPlural

  clientsMap = signal({
    '=0': 'no tenemos ningún cliente esperando.',
    '=1': 'tenemos un cliente esperando.',
    '=2': 'tenemos 2 clientes esperando.',
    other: 'tenemos # clientes esperando.',
  });

  clients = signal(['Maria', 'Pedro', 'Juan', 'Ana', 'Julio', 'Lucía', 'Sofía', 'Carlos', 'Marta']);

  deleteClient() {
    this.clients.update((prev) => prev.slice(1));
  }

  // KeyValuePipe
  profile = {
    name: 'Julio',
    age: 34,
    address: 'Calle 123, Ciudad',
  }

  // AsyncPipe
  promiseValue: Promise<string> = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Tenemos data en la promesa!');
      console.log('Promesa resuelta')
    }, 3500);
  })

  myObservableTimer = interval(2000).pipe(
    map((value) => value + 1 ),
    tap((value) => console.log('tap:', value))
  )
}
