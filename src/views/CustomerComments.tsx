import React, { useState, useRef } from "react";

interface ContactPerson {
  id: number;
  salutation: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  designation: string;
  department: string;
}

interface Customer {
  id: number;
  customerId: string;
  name: string;
  customerType: string;
  createdOn: string;
  createdBy: string;
  primaryContactSalutation: string;
  primaryContactFirstName: string;
  primaryContactLastName: string;
  companyName: string;
  displayName: string;
  emailAddress: string;
  phone1: string;
  phone2: string;
  pan: string;
  currency: string;
  paymentTerms: string;
  portalLanguage: string;
  documents: string;
  attention: string;
  country: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  faxNumber: string;
  contactPersons: ContactPerson[];
  remarks: string;
}

interface CustomerCommentsProps {
  customer: Customer;
}

interface Comment {
  id: number;
  content: string;
  timestamp: string;
  author: string;
}

const CustomerComments: React.FC<CustomerCommentsProps> = ({ customer }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [currentText, setCurrentText] = useState('');
  const textAreaRef = useRef<HTMLDivElement>(null);

  const handleFormatting = (command: string) => {
    document.execCommand(command, false, undefined);
    textAreaRef.current?.focus();
  };

  const handleAddComment = () => {
    if (textAreaRef.current && textAreaRef.current.innerHTML.trim() !== '' && textAreaRef.current.innerText.trim() !== 'Text....') {
      const newComment: Comment = {
        id: Date.now(),
        content: textAreaRef.current.innerHTML,
        timestamp: new Date().toLocaleString(),
        author: customer.createdBy || 'Current User'
      };
      
      setComments(prev => [newComment, ...prev]);
      
      // Clear the text area
      if (textAreaRef.current) {
        textAreaRef.current.innerHTML = '';
        textAreaRef.current.innerText = 'Text....';
        textAreaRef.current.classList.add('text-gray-400');
      }
    }
  };

  const handleTextChange = () => {
    if (textAreaRef.current) {
      const text = textAreaRef.current.innerText;
      if (text.trim() === '' || text === 'Text....') {
        textAreaRef.current.innerHTML = 'Text....';
        textAreaRef.current.classList.add('text-gray-400');
      } else {
        textAreaRef.current.classList.remove('text-gray-400');
      }
    }
  };

  const handleFocus = () => {
    if (textAreaRef.current && textAreaRef.current.innerText === 'Text....') {
      textAreaRef.current.innerHTML = '';
      textAreaRef.current.classList.remove('text-gray-400');
    }
  };

  const handleBlur = () => {
    if (textAreaRef.current && textAreaRef.current.innerText.trim() === '') {
      textAreaRef.current.innerHTML = 'Text....';
      textAreaRef.current.classList.add('text-gray-400');
    }
  };

  return (
    <div className="space-y-6">
      {/* Rich Text Editor Box */}
      <div className="border border-gray-300 rounded-lg shadow-sm bg-white">
        {/* Formatting Toolbar */}
        <div className="bg-gray-200 px-4 py-2 rounded-t-lg border-b border-gray-300">
          <div className="flex space-x-2">
            <button
              onClick={() => handleFormatting('bold')}
              className="w-8 h-8 flex items-center justify-center hover:bg-gray-300 rounded font-bold text-gray-700"
              title="Bold"
            >
              B
            </button>
            <button
              onClick={() => handleFormatting('italic')}
              className="w-8 h-8 flex items-center justify-center hover:bg-gray-300 rounded italic text-gray-700"
              title="Italic"
            >
              I
            </button>
            <button
              onClick={() => handleFormatting('underline')}
              className="w-8 h-8 flex items-center justify-center hover:bg-gray-300 rounded underline text-gray-700"
              title="Underline"
            >
              U
            </button>
          </div>
        </div>

        {/* Text Editor Area */}
        <div
          ref={textAreaRef}
          contentEditable
          className="min-h-[150px] p-4 text-gray-400 focus:outline-none focus:text-gray-900"
          onInput={handleTextChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={{ wordWrap: 'break-word' }}
          suppressContentEditableWarning={true}
        >
          Text....
        </div>

        {/* Separator Line */}
        <hr className="border-gray-300" />

        {/* Add Comment Button */}
        <div className="p-4">
          <button
            onClick={handleAddComment}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded border border-gray-300 hover:bg-gray-200 transition-colors"
          >
            Add Comment
          </button>
        </div>
      </div>

      {/* All Comments Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-900">All Comments</h3>
        
        {comments.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No comments yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm font-medium text-gray-900">{comment.author}</span>
                  <span className="text-sm text-gray-500">{comment.timestamp}</span>
                </div>
                <div 
                  className="text-gray-700 text-sm"
                  dangerouslySetInnerHTML={{ __html: comment.content }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerComments;