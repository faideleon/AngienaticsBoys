import FooterLayout from "../components/layout/FooterLayout";
import ContactCard from "../components/cards/ContactCard";
import Emergency from "../components/cards/EmergencyContactCard";
import { contacts } from "../data/contacts";
import { rules } from "../data/rules";
import { garbageRooms, rooms } from "../data/rooms";

export default function InfoPages({ userRoom, setUserRoom }) {
  const contactList = contacts;
  const rulesList = rules;
  let userRoomChoice = "01";
  function handleSetRoom(event) {
    userRoomChoice = event.target.value;
    setUserRoom(userRoomChoice);

    console.log("userChoice", userRoomChoice);
    switch(userRoomChoice){
      
    }
    localStorage.setItem("userRoom", userRoomChoice);
  }
  return (
    <div className="flex flex-col min-h-dvh ">
      <h1 className="p-7 pb-2 font-Anton text-[6rem] leading-none">INFO</h1>
      <div className="flex px-7 font-Archivo font-semibold justify-between items-center ">
        <h4 className="text-[1.2rem]">My room</h4>
        <select
          id="userRoomSelect"
          value={userRoom}
          onChange={handleSetRoom}
          className="text-[#211e1e] border pl-4  pr-20 py-1 rounded-[7px] text-4xl font-Anton font-semibold"
        >
          {rooms.map((room) => {
            return (
              <option key={room.number} value={room.number}>
                {room.number}
              </option>
            );
          })}
        </select>
      </div>
      <hr className="border-b border-[#06060620] mt-7" />
      <div className="px-7 mt-4">
        <h3 className="text-[2rem] font-Anton font-normal">Rules</h3>
        <ul className="list-disc pl-5 flex flex-col gap-2">
          {rulesList.map((rule) => {
            if (rule === rulesList[0])
              return (
                <li key={rule} className="mt-2">
                  {rule}
                </li>
              );
            else {
              return <li key={rule}>{rule}</li>;
            }
          })}
        </ul>
      </div>

      <hr className="border-b border-[#06060620] mt-7" />
      <div className="pb-30">
        <div className="px-7 mt-4">
          <h3 className="text-[2rem] font-Anton font-normal">Contacts</h3>

          {contactList.map((contact, index) => {
            return (
              <ContactCard
                className="text-black"
                ContactPerson={contact.title}
                Name={contact.name}
                Number={contact.contactNo}
                key={contact.id}
              ></ContactCard>
            );
          })}
        </div>
        <div className="h-10"></div>
        <Emergency Number="911"></Emergency>
      </div>
      <FooterLayout className="" backgroundColor="bg-[#211e1e]"></FooterLayout>
    </div>
  );
}
