import axios from 'axios';
import xml2js from 'xml2js'
const GDACS_FEED_URL = 'https://www.gdacs.org/xml/rss.xml';
export const disasterData = async ()=>{
 try {
       const {data} = await axios.get(GDACS_FEED_URL)
const result  = await xml2js.parseStringPromise(data,{trim:true})
//@ts-expect-error error
const item = result.rss.channel[0].item.map(item=>({
    title:item.title[0],
    description:item.description[0],
    link:item.link[0],
    pubDate:item.pubDate[0],
    location:[item['geo:Point'][0]['geo:lat'][0],item['geo:Point'][0]['geo:long'][0]]

}))
return item
 } catch (error:any) {
    console.log(error.message)
    throw new Error('error fetching disasters '+error.message)
 }
}