import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
export function StickyNote({
question,
onUpdate,
onDelete,
onReorder,
onStatusChange,
className,
isDraggable = true
}) {
const { user } = useAuth();
const [isUpdating, setIsUpdating] = useState(false);
const [isDragging, setIsDragging] = useState(false);
const [isHovering, setIsHovering] = useState(false);
const [dragPosition, setDragPosition] = useState('none');
const isTeacher = user?.role === 'teacher';
const isOwner = question.author?._id === user?.id;
const getQuestionColor = () => {
const colors = ['yellow', 'pink', 'blue', 'green', 'purple', 'indigo', 'orange', 'teal'];
if (question.color) return question.color;
const hash = question.text.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
return colors[hash % colors.length];
};
const handleStatusUpdate = async (newStatus) => {
if (!isTeacher) return;
setIsUpdating(true);
try {
await onUpdate(question._id, {
status: newStatus,
isImportant: newStatus === 'important' ? true : question.isImportant
});
} catch (error) {
console.error('Failed to update question:', error);
} finally {
setIsUpdating(false);
}
};
const handleImportantToggle = async () => {
if (!isTeacher) return;
setIsUpdating(true);
try {
await onUpdate(question._id, {
isImportant: !question.isImportant
});
} catch (error) {
console.error('Failed to toggle importance:', error);
} finally {
setIsUpdating(false);
}
};
const handleDelete = async () => {
if (!isTeacher && !isOwner) return;
if (window.confirm('Are you sure you want to delete this question?')) {
try {
await onDelete(question._id);
} catch (error) {
console.error('Failed to delete question:', error);
}
}
};
const handleMouseEnter = () => {
setIsHovering(true);
};
const handleMouseLeave = () => {
setIsHovering(false);
};
const handleDragStart = (e) => {
if (!isDraggable || (!isTeacher && !isOwner)) return;
setIsDragging(true);
setIsHovering(false);
e.dataTransfer.setData('text/plain', JSON.stringify({
questionId: question._id,
currentStatus: question.status,
isImportant: question.isImportant
}));
e.dataTransfer.effectAllowed = 'move';
const dragImage = e.currentTarget.cloneNode(true);
dragImage.style.transform = 'rotate(8deg) scale(0.9)';
dragImage.style.opacity = '0.95';
dragImage.style.boxShadow = '0 30px 60px rgba(0, 0, 0, 0.3)';
dragImage.style.position = 'absolute';
dragImage.style.top = '-2000px';
dragImage.style.left = '-2000px';
dragImage.style.zIndex = '9999';
dragImage.style.borderRadius = '12px';
dragImage.style.filter = 'brightness(1.1) saturate(1.2)';
dragImage.style.pointerEvents = 'none';
document.body.appendChild(dragImage);
const rect = e.currentTarget.getBoundingClientRect();
const offsetX = e.clientX - rect.left;
const offsetY = e.clientY - rect.top;
e.dataTransfer.setDragImage(dragImage, offsetX, offsetY);
setTimeout(() => {
if (document.body.contains(dragImage)) {
document.body.removeChild(dragImage);
}
}, 200);
};
const handleDragEnd = (e) => {
setIsDragging(false);
setDragPosition('none');
document.querySelectorAll('.sticky-note').forEach(el => {
el.classList.remove('drag-over-top', 'drag-over-bottom');
});
};
const handleDragOver = (e) => {
if (!isDraggable) return;
e.preventDefault();
e.dataTransfer.dropEffect = 'move';
const rect = e.currentTarget.getBoundingClientRect();
const y = e.clientY - rect.top;
const height = rect.height;
const position = y < height / 2 ? 'top' : 'bottom';
if (position !== dragPosition) {
setDragPosition(position);
e.currentTarget.classList.remove('drag-over-top', 'drag-over-bottom');
if (position === 'top') {
e.currentTarget.classList.add('drag-over-top');
} else {
e.currentTarget.classList.add('drag-over-bottom');
}
}
};
const handleDragLeave = (e) => {
if (!e.currentTarget.contains(e.relatedTarget)) {
setDragPosition('none');
e.currentTarget.classList.remove('drag-over-top', 'drag-over-bottom');
}
};
const handleDrop = (e) => {
e.preventDefault();
e.currentTarget.classList.remove('drag-over-top', 'drag-over-bottom');
try {
const dragData = JSON.parse(e.dataTransfer.getData('text/plain'));
const { questionId: draggedId } = dragData;
if (draggedId && draggedId !== question._id && onReorder) {
const rect = e.currentTarget.getBoundingClientRect();
const y = e.clientY - rect.top;
const height = rect.height;
const position = y < height / 2 ? 'before' : 'after';
console.log('Dropping:', draggedId, 'on:', question._id, 'position:', position);
onReorder(draggedId, question._id, position);
}
} catch (error) {
console.error('Drop reorder error:', error);
} finally {
setDragPosition('none');
}
};
const formatTime = (timestamp) => {
return new Date(timestamp).toLocaleTimeString([], {
hour: '2-digit',
minute: '2-digit'
});
};
return (
<div
draggable={isDraggable && (isTeacher || isOwner)}
onDragStart={handleDragStart}
onDragEnd={handleDragEnd}
onDragOver={handleDragOver}
onDragLeave={handleDragLeave}
onDrop={handleDrop}
onMouseEnter={handleMouseEnter}
onMouseLeave={handleMouseLeave}
onTouchStart={handleMouseEnter}
onTouchEnd={handleMouseLeave}
className={cn(
"sticky-note",
`color-${getQuestionColor()}`,
{
'important': question.isImportant,
'answered': question.status === 'answered',
'dragging': isDragging,
'hovering': isHovering && !isDragging,
'drag-over-top': dragPosition === 'top',
'drag-over-bottom': dragPosition === 'bottom'
},
className
)}
>
{}
<div className="mb-3">
<p className="text-sm leading-relaxed break-words">
{question.text}
</p>
</div>
{}
<div className="mb-3">
<p className="text-sm text-muted-foreground">
by {question.author?.name} • {question.course} • {formatTime(question.createdAt)}
</p>
</div>
{}
<div className="flex items-center justify-between">
<div className="flex items-center gap-2">
{question.isImportant && (
<span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 border border-yellow-500/30">
⭐ Important
</span>
)}
{question.status === 'answered' && (
<span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-secondary text-secondary-foreground">
✅ Answered
</span>
)}
</div>
{}
{(isTeacher || isOwner) && (
<div className="flex items-center gap-1">
{isTeacher && (
<>
<Button
size="sm"
variant="ghost"
onClick={handleImportantToggle}
disabled={isUpdating}
className="h-6 w-6 p-0 btn-micro hover:bg-yellow-100/50 dark:hover:bg-yellow-900/20"
title={question.isImportant ? 'Remove importance' : 'Mark as important'}
>
<span className="text-sm">
{question.isImportant ? '⭐' : '☆'}
</span>
</Button>
{question.status === 'answered' ? (
<Button
size="sm"
variant="ghost"
onClick={() => handleStatusUpdate('unanswered')}
disabled={isUpdating}
className="h-6 w-6 p-0 btn-micro text-orange-600 hover:text-orange-700 hover:bg-orange-100/50 dark:hover:bg-orange-900/20"
title="Move back to 'To Address'"
>
<span className="text-sm">⟲</span>
</Button>
) : (
<Button
size="sm"
variant="ghost"
onClick={() => handleStatusUpdate('answered')}
disabled={isUpdating}
className="h-6 px-2 text-xs btn-micro hover:bg-green-100/50 dark:hover:bg-green-900/20"
title="Mark as answered"
>
✓
</Button>
)}
</>
)}
{(isTeacher || isOwner) && (
<Button
size="sm"
variant="ghost"
onClick={handleDelete}
disabled={isUpdating}
className="h-6 w-6 p-0 btn-micro text-destructive hover:text-red-700 hover:bg-red-100/50 dark:hover:bg-red-900/20"
title="Delete question"
>
<span className="text-sm font-bold">×</span>
</Button>
)}
</div>
)}
</div>
</div>
);
}