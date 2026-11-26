import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import * as Sharing from 'expo-sharing';
import { Directory, File, Paths } from 'expo-file-system';
export type Attachment = {uri:string; name:string; mime:string};
const folder = new Directory(Paths.document,'notafacil-comprovantes');
function store(uri:string, originalName:string, mime:string):Attachment {
  folder.create({idempotent:true,intermediates:true});
  const ext = originalName.split('.').pop()?.replace(/[^a-z0-9]/gi,'').toLowerCase() || (mime==='application/pdf'?'pdf':'jpg');
  const name = `${Date.now()}-${Math.random().toString(36).slice(2,9)}.${ext}`;
  const source = new File(uri); const destination = new File(folder,name);
  source.copy(destination);
  return {uri:destination.uri,name:originalName,mime};
}
export async function fromGallery():Promise<Attachment|null> {
  const result=await ImagePicker.launchImageLibraryAsync({mediaTypes:['images'],quality:0.85});
  if(result.canceled) return null;
  const a=result.assets[0]; return store(a.uri,a.fileName||'nota.jpg',a.mimeType||'image/jpeg');
}
export async function fromCamera():Promise<Attachment|null> {
  const permission=await ImagePicker.requestCameraPermissionsAsync();
  if(!permission.granted) throw new Error('Permissão de câmera não concedida.');
  const result=await ImagePicker.launchCameraAsync({quality:0.85});
  if(result.canceled) return null;
  const a=result.assets[0]; return store(a.uri,a.fileName||'foto-nota.jpg',a.mimeType||'image/jpeg');
}
export async function fromDocuments():Promise<Attachment|null> {
  const result=await DocumentPicker.getDocumentAsync({type:['application/pdf','image/*'],copyToCacheDirectory:true});
  if(result.canceled) return null;
  const a=result.assets[0]; return store(a.uri,a.name,a.mimeType||'application/octet-stream');
}
export function removeAttachment(uri:string|null) {
  if(!uri) return;
  const file=new File(uri); if(file.exists) file.delete();
}
export async function shareAttachment(uri:string) {
  if(!(await Sharing.isAvailableAsync())) throw new Error('Compartilhamento indisponível neste dispositivo.');
  await Sharing.shareAsync(uri,{dialogTitle:'Abrir ou compartilhar comprovante'});
}
